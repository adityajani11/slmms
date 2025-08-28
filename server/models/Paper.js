const mongoose = require('mongoose');

const snapshotOption = new mongoose.Schema({
  text: String,
  isImage: Boolean,
  imgUrl: String,
});

const snapshotQuestion = new mongoose.Schema({
  questionText: String,
  questionImage: String,
  options: [snapshotOption],
  correctOptionIndex: Number,
  marks: Number,
  negativeMarks: Number,
  subject: String,
  standard: String,
  originalMcqId: { type: mongoose.Schema.Types.ObjectId, ref: 'MCQ' },
});

const paperSchema = new mongoose.Schema({
  title: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  questionsSnapshot: [snapshotQuestion], // immutable snapshot
  totalMarks: { type: Number, default: 0 },
  createdForStandard: String,
  createdForSubject: String,
  meta: { type: Object },
}, { timestamps: true });

module.exports = mongoose.model('Paper', paperSchema);
