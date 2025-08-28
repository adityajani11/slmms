const MCQ = require('../models/MCQ');

exports.create_mcq = async (req, res) => {
  try {
    const data = req.body;
    // basic validation
    if (!data.questionText || !data.options || !Array.isArray(data.options) || data.options.length < 2) {
      return res.status(400).json({ message: 'Invalid MCQ payload' });
    }
    const newMcq = await MCQ.create({
      ...data,
      createdBy: req.user._id
    });
    res.json({ mcq: newMcq });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.list_mcq = async (req, res) => {
  try {
    const { standard, subject, q } = req.query;
    const filter = { isDeleted: false };
    if (standard) filter.standard = standard;
    if (subject) filter.subject = subject;
    if (q) filter.questionText = { $regex: q, $options: 'i' };
    const mcqs = await MCQ.find(filter).limit(500).sort({ createdAt: -1 });
    res.json({ mcqs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update_mcq = async (req, res) => {
  try {
    const mcq = await MCQ.findById(req.params.id);
    if (!mcq) return res.status(404).json({ message: 'MCQ not found' });
    // only creator or admin allowed (server checks role below, but double-check)
    if (String(mcq.createdBy) !== String(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not allowed' });
    }
    Object.assign(mcq, req.body);
    await mcq.save();
    res.json({ mcq });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.delete_mcq = async (req, res) => {
  try {
    const mcq = await MCQ.findById(req.params.id);
    if (!mcq) return res.status(404).json({ message: 'MCQ not found' });
    // soft delete
    mcq.isDeleted = true;
    await mcq.save();
    res.json({ message: 'MCQ soft-deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
