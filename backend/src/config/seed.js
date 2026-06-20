async function seedAdmin() {
  const User = require('../models/User');

  const email = process.env.SEED_ADMIN_EMAIL || 'admin@satelite.com';
  const password = process.env.SEED_ADMIN_PASSWORD || 'Admin123';
  const name = process.env.SEED_ADMIN_NAME || 'Admin';

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    console.log(`Seed: usuario admin ja existe (${email}).`);
    return;
  }

  await User.create({ name, email, password, role: 'admin' });
  console.log(`Seed: usuario admin criado (${email} / ${password}).`);
}

async function seedSatellites() {
  const Satellite = require('../models/Satellite');
  const SATELLITE_SEED_DATA = require('../data/satelliteSeed');

  for (const sat of SATELLITE_SEED_DATA) {
    await Satellite.findOneAndUpdate({ noradId: sat.noradId }, sat, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }

  console.log(`Seed: ${SATELLITE_SEED_DATA.length} satelites sincronizados por categoria.`);
}

async function runSeeds() {
  await seedAdmin();
  await seedSatellites();
}

module.exports = { runSeeds, seedAdmin, seedSatellites };
