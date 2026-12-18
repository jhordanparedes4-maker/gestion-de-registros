const express = require('express');
const router = express.Router();
const controller = require('../controllers/personaController');

router.get('/', controller.listar);
router.post('/personas', controller.crear);
router.post('/personas/:id/eliminar', controller.eliminar);

module.exports = router;