const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc  Register new user
// @route POST /api/auth/register
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, businessName, defaultHourlyRate } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'A user with that email already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      businessName,
      defaultHourlyRate,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      businessName: user.businessName,
      defaultHourlyRate: user.defaultHourlyRate,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Login user
// @route POST /api/auth/login
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        businessName: user.businessName,
        defaultHourlyRate: user.defaultHourlyRate,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (err) {
    next(err);
  }
};

// @desc  Get logged-in user's profile
// @route GET /api/auth/me
const getMe = async (req, res) => {
  res.json(req.user);
};

// @desc  Update profile
// @route PUT /api/auth/me
const updateMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name ?? user.name;
    user.businessName = req.body.businessName ?? user.businessName;
    user.defaultHourlyRate = req.body.defaultHourlyRate ?? user.defaultHourlyRate;
    if (req.body.password) user.password = req.body.password;

    const updated = await user.save();
    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email,
      businessName: updated.businessName,
      defaultHourlyRate: updated.defaultHourlyRate,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { registerUser, loginUser, getMe, updateMe };
