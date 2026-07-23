const Invoice = require('../models/Invoice');
const Project = require('../models/Project');
const Client = require('../models/Client');
const TimeEntry = require('../models/TimeEntry');
const User = require('../models/User');
const generateInvoicePDF = require('../utils/generateInvoicePDF');
const path = require('path');

// @desc Generate invoice from unbilled time entries of a project
// @route POST /api/invoices/generate
// body: { projectId, dueDate }
const generateInvoice = async (req, res, next) => {
  try {
    const { projectId, dueDate } = req.body;

    const project = await Project.findOne({ _id: projectId, owner: req.user._id });
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const client = await Client.findOne({ _id: project.client, owner: req.user._id });
    if (!client) return res.status(404).json({ message: 'Client not found' });

    const unbilled = await TimeEntry.find({
      project: projectId,
      owner: req.user._id,
      billed: false,
    });

    if (unbilled.length === 0) {
      return res.status(400).json({ message: 'No unbilled time entries for this project' });
    }

    // Time Tracking x Hourly Rate = Invoice Amount
    const items = unbilled.map((entry) => ({
      description: entry.description || 'Work performed',
      hours: entry.hours,
      rate: project.hourlyRate,
      amount: parseFloat((entry.hours * project.hourlyRate).toFixed(2)),
    }));

    const subtotal = parseFloat(items.reduce((sum, i) => sum + i.amount, 0).toFixed(2));
    const total = subtotal;

    const count = await Invoice.countDocuments({ owner: req.user._id });
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;

    const invoice = await Invoice.create({
      owner: req.user._id,
      client: client._id,
      project: project._id,
      invoiceNumber,
      items,
      subtotal,
      total,
      dueDate,
      timeEntries: unbilled.map((e) => e._id),
    });

    await TimeEntry.updateMany(
      { _id: { $in: unbilled.map((e) => e._id) } },
      { $set: { billed: true } }
    );

    res.status(201).json(invoice);
  } catch (err) {
    next(err);
  }
};

const getInvoices = async (req, res, next) => {
  try {
    const invoices = await Invoice.find({ owner: req.user._id })
      .populate('client', 'name company')
      .populate('project', 'name')
      .sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    next(err);
  }
};

const getInvoice = async (req, res, next) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, owner: req.user._id })
      .populate('client')
      .populate('project');
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (err) {
    next(err);
  }
};

const updateInvoiceStatus = async (req, res, next) => {
  try {
    const invoice = await Invoice.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { status: req.body.status },
      { new: true }
    );
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (err) {
    next(err);
  }
};

// @desc Download invoice as PDF
// @route GET /api/invoices/:id/pdf
const downloadInvoicePDF = async (req, res, next) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, owner: req.user._id })
      .populate('client')
      .populate('project');
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    const user = await User.findById(req.user._id);

    const filePath = generateInvoicePDF({
      invoice,
      user,
      client: invoice.client,
      project: invoice.project,
    });

    res.download(filePath, `${invoice.invoiceNumber}.pdf`);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  generateInvoice,
  getInvoices,
  getInvoice,
  updateInvoiceStatus,
  downloadInvoicePDF,
};
