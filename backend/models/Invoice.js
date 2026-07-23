const mongoose = require('mongoose');

const invoiceItemSchema = new mongoose.Schema(
  {
    description: String,
    hours: Number,
    rate: Number,
    amount: Number,
  },
  { _id: false }
);

const invoiceSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    invoiceNumber: { type: String, required: true, unique: true },
    items: [invoiceItemSchema],
    subtotal: { type: Number, required: true },
    total: { type: Number, required: true },
    status: { type: String, enum: ['draft', 'sent', 'paid'], default: 'draft' },
    issueDate: { type: Date, default: Date.now },
    dueDate: { type: Date },
    timeEntries: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TimeEntry' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Invoice', invoiceSchema);
