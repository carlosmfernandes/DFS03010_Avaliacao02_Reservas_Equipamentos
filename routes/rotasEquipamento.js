var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js')

/* GET dashboard de equipamentos. */
router.get('/dashboard', controllerEquipamento.dashboard);

/* GET detalhes do equipamento. */
router.get('/detalhes/:id', controllerEquipamento.detalhes);

/* GET e POST alteração da quantidade disponível. */
router.get('/quantidade/:id', controllerEquipamento.quantidade_get);
router.post('/quantidade/:id', controllerEquipamento.quantidade_post);

module.exports = router;
