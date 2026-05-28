const User = require('../models/User');

// @desc Get all users (admin)
// @route GET /api/users
const getUsers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const total = await User.countDocuments();
  const users = await User.find().select('-password').skip(skip).limit(limit).sort({ createdAt: -1 });
  res.json({ users, page, pages: Math.ceil(total / limit), total });
};

// @desc Get user by ID (admin)
// @route GET /api/users/:id
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

// @desc Update user role/status (admin)
// @route PUT /api/users/:id
const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.role = req.body.role || user.role;
  user.isActive = req.body.isActive !== undefined ? req.body.isActive : user.isActive;
  const updated = await user.save();
  res.json({ _id: updated._id, name: updated.name, email: updated.email, role: updated.role, isActive: updated.isActive });
};

// @desc Delete user (admin)
// @route DELETE /api/users/:id
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.deleteOne();
  res.json({ message: 'User removed' });
};

module.exports = { getUsers, getUserById, updateUser, deleteUser };
