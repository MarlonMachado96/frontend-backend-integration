require('dotenv').config();

const mongoose = require('mongoose');
const { sequelize } = require('../../src/config/postgres');
const User = require('../../src/models/User');
const Car = require('../../src/models/Car');
const Motorcycle = require('../../src/models/Motorcycle');
const ClothingBrand = require('../../src/models/ClothingBrand');
const { connectMongo } = require('../../src/config/mongo');
const { connectPostgres } = require('../../src/config/postgres');

let app;

async function setupTestDb() {
  await connectPostgres();
  await connectMongo();
}

async function clearDatabases() {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
  await User.destroy({ where: {}, truncate: true, cascade: true, restartIdentity: true });
}

async function getApp() {
  if (!app) {
    app = require('../../src/app');
  }
  return app;
}

async function createAdminAndLogin(agent) {
  await User.create({
    name: 'Admin Test',
    email: 'admin@test.com',
    password: 'Admin1234',
    role: 'admin',
  });

  const loginRes = await agent.post('/api/auth/login').send({
    email: 'admin@test.com',
    password: 'Admin1234',
  });

  if (!loginRes.body.token) {
    throw new Error(`Falha ao autenticar admin: ${JSON.stringify(loginRes.body)}`);
  }

  return loginRes.body.token;
}

async function createUserAndLogin(agent) {
  await User.create({
    name: 'User Test',
    email: 'user@test.com',
    password: 'User1234',
    role: 'user',
  });

  const loginRes = await agent.post('/api/auth/login').send({
    email: 'user@test.com',
    password: 'User1234',
  });

  return loginRes.body.token;
}

async function closeConnections() {
  const mongoose = require('mongoose');
  const { sequelize } = require('../../src/config/postgres');
  await mongoose.connection.close();
  await sequelize.close();
}

module.exports = {
  setupTestDb,
  clearDatabases,
  getApp,
  createAdminAndLogin,
  createUserAndLogin,
  closeConnections,
};
