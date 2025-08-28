const User = require('../models/User');
const Audit = require('../models/Audit');
const bcrypt = require('bcryptjs');

// list users (admin only)
exports.list_users = async (req,res) => {
  try {
    const users = await User.find({}).select('-password').limit(1000).sort({ createdAt:-1 });
    res.json({ users });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

exports.get_user = async (req,res) => {
  try {
    const u = await User.findById(req.params.id).select('-password');
    if (!u) return res.status(404).json({ message:'Not found' });
    res.json({ user: u });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

// admin update user (role change, disable, etc.)
exports.update_user = async (req,res) => {
  try {
    const { role, disabled, fullName, standard } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message:'User not found' });

    // don't allow changing own role to remove admin
    if (String(req.user._id) === String(user._id) && role && role !== user.role) {
      return res.status(400).json({ message: 'Cannot change your own role' });
    }

    if (role) user.role = role;
    if (typeof disabled === 'boolean') user.disabled = disabled;
    if (fullName) user.fullName = fullName;
    if (standard) user.standard = standard;

    await user.save();

    await Audit.create({
      action: 'user-update',
      actor: req.user._id,
      targetType: 'User',
      targetId: user._id,
      meta: { role, disabled }
    });

    res.json({ user: user.toObject({ getters:true }) });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

// admin create user (optional)
exports.create_user = async (req,res) => {
  try {
    const { username, password, role='student', fullName } = req.body;
    if (!username || !password) return res.status(400).json({ message:'username & password required' });
    let exists = await User.findOne({ username });
    if (exists) return res.status(400).json({ message:'Username exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const user = await User.create({ username, password: hashed, role, fullName });

    await Audit.create({ action:'user-create', actor:req.user._id, targetType:'User', targetId:user._id });
    res.json({ user: { id:user._id, username:user.username, role:user.role }});
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};

// admin hard delete (use carefully) — we provide soft by default but allow hard-delete with audit
exports.delete_user = async (req,res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message:'User not found' });
    await User.deleteOne({ _id: user._id });

    await Audit.create({ action:'user-delete', actor:req.user._id, targetType:'User', targetId:user._id });
    res.json({ message:'User deleted' });
  } catch (err){ console.error(err); res.status(500).json({ message:'Server error' }); }
};
