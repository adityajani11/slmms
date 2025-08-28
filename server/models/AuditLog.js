const mongoose = require('mongoose');

const auditSchema = new mongoose.Schema({
  action: { type: String, required: true }, // e.g., 'create-mcq', 'delete-paper'
  collectionName: { type: String },
  documentId: { type: mongoose.Schema.Types.ObjectId },
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  details: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AuditLog', auditSchema);
