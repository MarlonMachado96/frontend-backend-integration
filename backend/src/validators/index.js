const { body, param, query } = require('express-validator');

const authValidators = {
  register: [
    body('name').trim().notEmpty().withMessage('Nome e obrigatorio.').isLength({ max: 100 }),
    body('email').trim().isEmail().withMessage('Email invalido.').normalizeEmail(),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Senha deve ter no minimo 8 caracteres.')
      .matches(/[A-Za-z]/)
      .withMessage('Senha deve conter letras.')
      .matches(/\d/)
      .withMessage('Senha deve conter numeros.'),
    body('role').optional().isIn(['user', 'admin']).withMessage('Role invalida.'),
  ],
  login: [
    body('email').trim().isEmail().withMessage('Email invalido.').normalizeEmail(),
    body('password').notEmpty().withMessage('Senha e obrigatoria.'),
  ],
};

const userValidators = {
  create: [
    body('name').trim().notEmpty().withMessage('Nome e obrigatorio.').isLength({ max: 100 }),
    body('email').trim().isEmail().withMessage('Email invalido.').normalizeEmail(),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Senha deve ter no minimo 8 caracteres.')
      .matches(/[A-Za-z]/)
      .withMessage('Senha deve conter letras.')
      .matches(/\d/)
      .withMessage('Senha deve conter numeros.'),
    body('role').optional().isIn(['user', 'admin']).withMessage('Role invalida.'),
  ],
  update: [
    param('id').isInt({ min: 1 }).withMessage('ID invalido.'),
    body('name').optional().trim().notEmpty().isLength({ max: 100 }),
    body('email').optional().trim().isEmail().normalizeEmail(),
    body('password')
      .optional()
      .isLength({ min: 8 })
      .matches(/[A-Za-z]/)
      .matches(/\d/),
    body('role').optional().isIn(['user', 'admin']),
  ],
  id: [param('id').isInt({ min: 1 }).withMessage('ID invalido.')],
};

const mongoId = [param('id').isMongoId().withMessage('ID invalido.')];

const carValidators = {
  create: [
    body('brand').trim().notEmpty().isLength({ max: 100 }),
    body('model').trim().notEmpty().isLength({ max: 100 }),
    body('year').isInt({ min: 1886, max: 2100 }),
    body('color').trim().notEmpty().isLength({ max: 50 }),
  ],
  update: [
    ...mongoId,
    body('brand').optional().trim().notEmpty().isLength({ max: 100 }),
    body('model').optional().trim().notEmpty().isLength({ max: 100 }),
    body('year').optional().isInt({ min: 1886, max: 2100 }),
    body('color').optional().trim().notEmpty().isLength({ max: 50 }),
  ],
  id: mongoId,
};

const motorcycleValidators = {
  create: [
    body('brand').trim().notEmpty().isLength({ max: 100 }),
    body('model').trim().notEmpty().isLength({ max: 100 }),
    body('engineCapacity').isInt({ min: 50, max: 2500 }),
    body('year').isInt({ min: 1885, max: 2100 }),
  ],
  update: [
    ...mongoId,
    body('brand').optional().trim().notEmpty().isLength({ max: 100 }),
    body('model').optional().trim().notEmpty().isLength({ max: 100 }),
    body('engineCapacity').optional().isInt({ min: 50, max: 2500 }),
    body('year').optional().isInt({ min: 1885, max: 2100 }),
  ],
  id: mongoId,
};

const clothingBrandValidators = {
  create: [
    body('name').trim().notEmpty().isLength({ max: 100 }),
    body('country').trim().notEmpty().isLength({ max: 100 }),
    body('foundedYear').isInt({ min: 1000, max: 2100 }),
  ],
  update: [
    ...mongoId,
    body('name').optional().trim().notEmpty().isLength({ max: 100 }),
    body('country').optional().trim().notEmpty().isLength({ max: 100 }),
    body('foundedYear').optional().isInt({ min: 1000, max: 2100 }),
  ],
  id: mongoId,
};

const satelliteValidators = {
  create: [
    body('name').trim().notEmpty().isLength({ max: 150 }),
    body('noradId').isInt({ min: 1 }),
    body('category').isIn(['communication', 'navigation', 'earth_observation', 'science', 'military']),
    body('description').optional().trim().isLength({ max: 1000 }),
    body('operator').optional().trim().isLength({ max: 100 }),
    body('tleLine1').trim().notEmpty().isLength({ max: 70 }),
    body('tleLine2').trim().notEmpty().isLength({ max: 70 }),
    body('latitude').isFloat({ min: -90, max: 90 }),
    body('longitude').isFloat({ min: -180, max: 180 }),
    body('altitude').isFloat({ min: 0 }),
    body('status').optional().isIn(['active', 'inactive', 'decommissioned']),
  ],
  update: [
    ...mongoId,
    body('name').optional().trim().notEmpty().isLength({ max: 150 }),
    body('noradId').optional().isInt({ min: 1 }),
    body('category').optional().isIn(['communication', 'navigation', 'earth_observation', 'science', 'military']),
    body('description').optional().trim().isLength({ max: 1000 }),
    body('operator').optional().trim().isLength({ max: 100 }),
    body('tleLine1').optional().trim().notEmpty().isLength({ max: 70 }),
    body('tleLine2').optional().trim().notEmpty().isLength({ max: 70 }),
    body('latitude').optional().isFloat({ min: -90, max: 90 }),
    body('longitude').optional().isFloat({ min: -180, max: 180 }),
    body('altitude').optional().isFloat({ min: 0 }),
    body('status').optional().isIn(['active', 'inactive', 'decommissioned']),
  ],
  list: [
    query('category').optional().isIn(['communication', 'navigation', 'earth_observation', 'science', 'military']),
  ],
  id: mongoId,
};

module.exports = {
  authValidators,
  userValidators,
  carValidators,
  motorcycleValidators,
  clothingBrandValidators,
  satelliteValidators,
};
