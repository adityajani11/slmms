const Standard = require('../models/Standard');
const Audit = require('../models/Audit');

exports.create_standard = async (req,res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message:'Name required' });
    const exists = await Standard.findOne({ name });
    if (exists) return res.status(400).json({ message:'Standard exists' });
    const s = await Standard.create({ name, description });
    await Audit.create({ action:'standard-create', actor:req.user._id, targetType:'Standard', targetId: s._id });
    res.json({ standard: s });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.list_standards = async (req,res) => {
  try {
    const list = await Standard.find({}).sort({ name:1 });
    res.json({ standards: list });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.update_standard = async (req,res) => {
  try {
    const s = await Standard.findById(req.params.id);
    if (!s) return res.status(404).json({ message:'Not found' });
    s.name = req.body.name || s.name;
    s.description = req.body.description || s.description;
    await s.save();
    await Audit.create({ action:'standard-update', actor:req.user._id, targetType:'Standard', targetId: s._id });
    res.json({ standard: s });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.delete_standard = async (req,res) => {
  try {
    await Standard.deleteOne({ _id:req.params.id });
    await Audit.create({ action:'standard-delete', actor:req.user._id, targetType:'Standard', targetId: req.params.id });
    res.json({ message:'Deleted' });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};
