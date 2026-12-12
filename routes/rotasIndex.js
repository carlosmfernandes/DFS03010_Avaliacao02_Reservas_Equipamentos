var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex.js')

/* GET tela principal. */
router.get('/', controllerIndex.get_tela_principal);

/* POST tela principal (pesquisa de equipamentos). */
router.post('/', controllerIndex.post_tela_principal);

/* GET povoamento dos bancos de dados. */
router.get('/povoamento', controllerIndex.povoamento);

module.exports = router;
