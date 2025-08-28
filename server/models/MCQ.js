const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isImage: { type: Boolean, default: false },
  imgUrl: { type: String }, // optional
});

const mcqSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  questionImage: { type: String },
  options: { type: [optionSchema], required: true }, // usually 4
  correctOptionIndex: { type: Number, required: true },
  marks: { type: Number, default: 1 },
  negativeMarks: { type: Number, default: 0 },
  subject: { type: String }, // subject id or name
  standard: { type: String },
  tags: [String],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('MCQ', mcqSchema);
