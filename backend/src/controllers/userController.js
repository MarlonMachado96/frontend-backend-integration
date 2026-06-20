const User = require('../models/User');

async function listUsers(req, res, next) {
  try {
    const users = await User.findAll({ order: [['id', 'ASC']] });
    return res.json(users.map((u) => u.toSafeJSON()));
  } catch (error) {
    return next(error);
  }
}

async function getUser(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuario nao encontrado.' });
    }
    return res.json(user.toSafeJSON());
  } catch (error) {
    return next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role: role || 'user' });
    return res.status(201).json(user.toSafeJSON());
  } catch (error) {
    return next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuario nao encontrado.' });
    }

    const { name, email, password, role } = req.body;
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (password !== undefined) user.password = password;
    if (role !== undefined) user.role = role;

    await user.save();
    return res.json(user.toSafeJSON());
  } catch (error) {
    return next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuario nao encontrado.' });
    }

    await user.destroy();
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser };
