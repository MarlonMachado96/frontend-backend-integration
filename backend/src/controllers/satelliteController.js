const Satellite = require('../models/Satellite');
const { CATEGORIES } = require('../models/Satellite');
const createCrudController = require('./crudController');

const base = createCrudController(Satellite, 'Satelite');

const CATEGORY_META = {
  communication: {
    label: 'Comunicação',
    icon: '📡',
    description: 'Retransmitem sinais para internet, telefonia e TV.',
  },
  navigation: {
    label: 'Navegação e Posicionamento',
    icon: '📍',
    description: 'GNSS — GPS, Galileo, GLONASS e localização global.',
  },
  earth_observation: {
    label: 'Observação da Terra',
    icon: '🌍',
    description: 'Meteorologia, desmatamento, agricultura e clima.',
  },
  science: {
    label: 'Ciência e Exploração',
    icon: '🔬',
    description: 'Laboratórios orbitais e telescópios espaciais.',
  },
  military: {
    label: 'Militar e Espionagem',
    icon: '🛡️',
    description: 'Reconhecimento e defesa — dados operacionais restritos.',
  },
};

module.exports = {
  async listCategories(req, res) {
    const counts = await Satellite.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    const countMap = Object.fromEntries(counts.map((c) => [c._id, c.count]));

    const categories = CATEGORIES.map((key) => ({
      key,
      ...CATEGORY_META[key],
      count: countMap[key] || 0,
    }));

    return res.json(categories);
  },

  async list(req, res, next) {
    try {
      const filter = {};
      if (req.query.category && CATEGORIES.includes(req.query.category)) {
        filter.category = req.query.category;
      }

      const items = await Satellite.find(filter).sort({ category: 1, name: 1 });
      return res.json(items);
    } catch (error) {
      return next(error);
    }
  },

  get: base.get,
  create: base.create,
  update: base.update,
  remove: base.remove,
};
