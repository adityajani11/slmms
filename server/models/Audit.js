const mongoose = require('mongoose');

const auditSchema = new mongoose.Schema({
  action: { type: String, required: true }, // e.g., "delete-mcq", "user-disable"
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  targetType: String,
  targetId: mongoose.Schema.Types.ObjectId,
  meta: Object
}, { timestamps: true });

module.exports = mongoose.model('Audit', auditSchema);
