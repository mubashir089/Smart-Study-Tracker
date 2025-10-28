const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  taskName: { type: String, required: true },
  subject: { type: String, default: '' },
  estimatedTime: { type: Number, default: 0 },
  priority: { type: String, enum: ['Low','Medium','High'], default: 'Medium' },
  status: { type: String, enum: ['pending','completed'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
