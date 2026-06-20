const express = require('express');
const ClothingBrand = require('../models/ClothingBrand');
const createCrudController = require('../controllers/crudController');
const { clothingBrandValidators } = require('../validators');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();
const controller = createCrudController(ClothingBrand, 'Marca de roupa');

router.use(authenticate);

/**
 * @swagger
 * /api/clothing-brands:
 *   get:
 *     tags: [ClothingBrands]
 *     summary: Listar marcas de roupa
 *     responses:
 *       200:
 *         description: Lista de marcas
 */
router.get('/', controller.list);

/**
 * @swagger
 * /api/clothing-brands/{id}:
 *   get:
 *     tags: [ClothingBrands]
 *     summary: Buscar marca por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Marca encontrada
 */
router.get('/:id', clothingBrandValidators.id, validate, controller.get);

/**
 * @swagger
 * /api/clothing-brands:
 *   post:
 *     tags: [ClothingBrands]
 *     summary: Criar marca de roupa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, country, foundedYear]
 *             properties:
 *               name: { type: string }
 *               country: { type: string }
 *               foundedYear: { type: integer }
 *     responses:
 *       201:
 *         description: Marca criada
 */
router.post('/', clothingBrandValidators.create, validate, controller.create);

/**
 * @swagger
 * /api/clothing-brands/{id}:
 *   put:
 *     tags: [ClothingBrands]
 *     summary: Atualizar marca de roupa
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Marca atualizada
 */
router.put('/:id', clothingBrandValidators.update, validate, controller.update);

/**
 * @swagger
 * /api/clothing-brands/{id}:
 *   delete:
 *     tags: [ClothingBrands]
 *     summary: Remover marca de roupa
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204:
 *         description: Marca removida
 */
router.delete('/:id', clothingBrandValidators.id, validate, controller.remove);

module.exports = router;
