const mongoose = require('mongoose');

const timeEntrySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
    description: { type: String, default: '' },
    hours: { type: Number, required: true, min: 0 },
    date: { type: Date, required: true, default: Date.now },
    billed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TimeEntry', timeEntrySchema);
