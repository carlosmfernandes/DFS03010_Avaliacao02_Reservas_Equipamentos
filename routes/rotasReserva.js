var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js')

/* GET gerenciamento de reservas. */
router.get('/gerencia', controllerReserva.gerencia);

/* GET alteração do status da reserva. */
router.get('/pendente/:id', controllerReserva.pendente);
router.get('/confirma/:id', controllerReserva.confirma);
router.get('/cancela/:id', controllerReserva.cancela);

/* GET e POST realização de reserva (id do equipamento na URL). */
router.get('/cria/:id', controllerReserva.cria_get);
router.post('/cria/:id', controllerReserva.cria_post);

module.exports = router;
