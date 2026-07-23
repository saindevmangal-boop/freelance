const TimeEntry = require('../models/TimeEntry');

const getTimeEntries = async (req, res, next) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.project) filter.project = req.query.project;
    if (req.query.billed !== undefined) filter.billed = req.query.billed === 'true';
    const entries = await TimeEntry.find(filter)
      .populate('project', 'name hourlyRate')
      .populate('task', 'title')
      .sort({ date: -1 });
    res.json(entries);
  } catch (err) {
    next(err);
  }
};

const createTimeEntry = async (req, res, next) => {
  try {
    const entry = await TimeEntry.create({ ...req.body, owner: req.user._id });
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
};

const updateTimeEntry = async (req, res, next) => {
  try {
    const entry = await TimeEntry.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!entry) return res.status(404).json({ message: 'Time entry not found' });
    res.json(entry);
  } catch (err) {
    next(err);
  }
};

const deleteTimeEntry = async (req, res, next) => {
  try {
    const entry = await TimeEntry.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!entry) return res.status(404).json({ message: 'Time entry not found' });
    res.json({ message: 'Time entry removed' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTimeEntries, createTimeEntry, updateTimeEntry, deleteTimeEntry };
