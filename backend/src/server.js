require('dotenv').config();

const app = require('./app');
const { connectPostgres } = require('./config/postgres');
const { connectMongo } = require('./config/mongo');
const { runSeeds } = require('./config/seed');

const PORT = process.env.PORT || 3000;

async function start() {
  await connectPostgres();
  await connectMongo();
  await runSeeds();

  app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
    console.log(`Swagger: http://localhost:${PORT}/api-docs`);
  });
}

if (require.main === module) {
  start().catch((err) => {
    console.error('Falha ao iniciar servidor:', err);
    process.exit(1);
  });
}

module.exports = { app, start };
