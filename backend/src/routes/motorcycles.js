const express = require('express');
const Motorcycle = require('../models/Motorcycle');
const createCrudController = require('../controllers/crudController');
const { motorcycleValidators } = require('../validators');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();
const controller = createCrudController(Motorcycle, 'Moto');

router.use(authenticate);

/**
 * @swagger
 * /api/motorcycles:
 *   get:
 *     tags: [Motorcycles]
 *     summary: Listar motos
 *     responses:
 *       200:
 *         description: Lista de motos
 */
router.get('/', controller.list);

/**
 * @swagger
 * /api/motorcycles/{id}:
 *   get:
 *     tags: [Motorcycles]
 *     summary: Buscar moto por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Moto encontrada
 */
router.get('/:id', motorcycleValidators.id, validate, controller.get);

/**
 * @swagger
 * /api/motorcycles:
 *   post:
 *     tags: [Motorcycles]
 *     summary: Criar moto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [brand, model, engineCapacity, year]
 *             properties:
 *               brand: { type: string }
 *               model: { type: string }
 *               engineCapacity: { type: integer }
 *               year: { type: integer }
 *     responses:
 *       201:
 *         description: Moto criada
 */
router.post('/', motorcycleValidators.create, validate, controller.create);

/**
 * @swagger
 * /api/motorcycles/{id}:
 *   put:
 *     tags: [Motorcycles]
 *     summary: Atualizar moto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Moto atualizada
 */
router.put('/:id', motorcycleValidators.update, validate, controller.update);

/**
 * @swagger
 * /api/motorcycles/{id}:
 *   delete:
 *     tags: [Motorcycles]
 *     summary: Remover moto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204:
 *         description: Moto removida
 */
router.delete('/:id', motorcycleValidators.id, validate, controller.remove);

module.exports = router;
