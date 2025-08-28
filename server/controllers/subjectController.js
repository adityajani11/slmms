const Subject = require('../models/Subject');
const Audit = require('../models/Audit');

exports.create_subject = async (req,res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message:'Name required' });
    const exists = await Subject.findOne({ name });
    if (exists) return res.status(400).json({ message:'Subject exists' });
    const s = await Subject.create({ name, description, createdBy: req.user._id });
    await Audit.create({ action:'subject-create', actor:req.user._id, targetType:'Subject', targetId: s._id });
    res.json({ subject: s });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.list_subjects = async (req,res) => {
  try {
    const subs = await Subject.find({}).sort({ name:1 });
    res.json({ subjects: subs });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.update_subject = async (req,res) => {
  try {
    const s = await Subject.findById(req.params.id);
    if (!s) return res.status(404).json({ message:'Not found' });
    s.name = req.body.name || s.name;
    s.description = req.body.description || s.description;
    await s.save();
    await Audit.create({ action:'subject-update', actor:req.user._id, targetType:'Subject', targetId: s._id });
    res.json({ subject: s });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.delete_subject = async (req,res) => {
  try {
    await Subject.deleteOne({ _id: req.params.id });
    await Audit.create({ action:'subject-delete', actor:req.user._id, targetType:'Subject', targetId: req.params.id });
    res.json({ message:'Deleted' });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};
