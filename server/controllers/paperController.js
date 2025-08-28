const MCQ = require('../models/MCQ');
const Paper = require('../models/Paper');

/**
 * Rules: Staff can create papers with total marks <= 100
 *        Admin can create any
 *        Students should not be allowed to create papers (RBAC enforces)
 *        If requirement earlier states Student <=120, we enforce staff vs student differently:
 *        We'll implement Staff cap 100 (per requirement), but if a role 'student' needs to create, cap 120.
 */

const MARKS_CAPS = {
  staff: 100,
  student: 120,
  admin: Number.MAX_SAFE_INTEGER
};

exports.create_paper = async (req, res) => {
  try {
    const { title, mcqIds = [], createdForStandard, createdForSubject, meta = {} } = req.body;
    if (!title || !Array.isArray(mcqIds) || mcqIds.length === 0) {
      return res.status(400).json({ message: 'Title and mcqIds required' });
    }

    // fetch MCQs
    const mcqs = await MCQ.find({ _id: { $in: mcqIds }, isDeleted: false });
    if (mcqs.length !== mcqIds.length) {
      return res.status(400).json({ message: 'Some MCQs not found or deleted' });
    }

    // prepare snapshot
    const snapshot = mcqs.map(m => ({
      questionText: m.questionText,
      questionImage: m.questionImage,
      options: m.options.map(o => ({ text: o.text, isImage: o.isImage, imgUrl: o.imgUrl })),
      correctOptionIndex: m.correctOptionIndex,
      marks: m.marks,
      negativeMarks: m.negativeMarks,
      subject: m.subject,
      standard: m.standard,
      originalMcqId: m._id
    }));

    const totalMarks = snapshot.reduce((s, q) => s + Number(q.marks || 0), 0);

    const cap = MARKS_CAPS[req.user.role] ?? 100;
    if (totalMarks > cap) {
      return res.status(400).json({ message: `Total marks ${totalMarks} exceed allowed cap ${cap} for role ${req.user.role}` });
    }

    const created = await Paper.create({
      title,
      createdBy: req.user._id,
      questionsSnapshot: snapshot,
      totalMarks,
      createdForStandard,
      createdForSubject,
      meta
    });

    res.json({ paper: created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.list_papers = async (req, res) => {
  try {
    const papers = await Paper.find({}).sort({ createdAt: -1 }).limit(500);
    res.json({ papers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.get_paper = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id).populate('createdBy', 'username fullName');
    if (!paper) return res.status(404).json({ message: 'Paper not found' });
    res.json({ paper });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
