const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    hourlyRate: { type: Number, required: true, default: 0 },
    status: { type: String, enum: ['active', 'on_hold', 'completed'], default: 'active' },
    deadline: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
