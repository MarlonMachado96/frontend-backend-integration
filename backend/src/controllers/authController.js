const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: 'Email ja cadastrado.' });
    }

    const allowedRole = role === 'admin' ? 'admin' : 'user';
    const user = await User.create({ name, email, password, role: allowedRole });

    return res.status(201).json(user.toSafeJSON());
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.validatePassword(password))) {
      return res.status(401).json({ error: 'Credenciais invalidas.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    return res.json({ token, user: user.toSafeJSON() });
  } catch (error) {
    return next(error);
  }
}

module.exports = { register, login };
