const express = require('express');
const controller = require('../controllers/satelliteController');
const { satelliteValidators } = require('../validators');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

router.use(authenticate);

router.get('/categories', controller.listCategories);

router.get('/', satelliteValidators.list, validate, controller.list);

router.get('/:id', satelliteValidators.id, validate, controller.get);

router.post('/', satelliteValidators.create, validate, controller.create);

router.put('/:id', satelliteValidators.update, validate, controller.update);

router.delete('/:id', satelliteValidators.id, validate, controller.remove);

module.exports = router;
