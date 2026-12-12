// importação dos modelos de dados
const { Op } = require('sequelize');
const Equipamento = require('../model/modelosNaoRelacional.js');
const { Participante, Espaco, Reserva } = require('../model/modelosRelacional.js');

// e-mail do participante que simula o usuário autenticado (cadastrado no povoamento)
const EMAIL_USUARIO = "ana.martins@centroatividades.com.br"

// data_uso é gravada como meia-noite em UTC; por isso a exibição usa o fuso UTC,
// para a data não aparecer um dia antes no horário de Brasília
function formata_data_uso(data) {
  return data.toLocaleDateString('pt-BR', { timeZone: 'UTC' })
}

// tela de realização de reserva (id do equipamento na URL)
exports.cria_get = async function (req, res) {
  const id = req.params.id
  const equipamento = await Equipamento.findById(id, ['nome', 'categoria', 'quantidade_disponivel'])
  const espacos = await Espaco.findAll()

  const contexto = {
    titulo_pagina: "Realização de Reserva",
    id: equipamento._id,
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    quantidade_disponivel: equipamento.quantidade_disponivel,
    disponivel: equipamento.quantidade_disponivel > 0,
    espacos: espacos,
  }
  res.render('criaReserva', contexto)
}

// cria a reserva com status inicial PENDENTE e exibe a confirmação
exports.cria_post = async function (req, res) {
  const id = req.params.id
  const equipamento = await Equipamento.findById(id, ['nome'])
  const espaco = await Espaco.findByPk(req.body.espaco_id)
  const participante = await Participante.findOne({
    where: { email: EMAIL_USUARIO },
  })

  const reserva = await Reserva.create({
    data_uso: req.body.data_uso,
    periodo: req.body.periodo,
    quantidade: req.body.quantidade,
    // não precisamos passar o campo 'status' por ter valor padrão (PENDENTE)
    equipamento_mongodb_id: equipamento.id,
    participante_id: participante.id,
    espaco_id: espaco.id,
  })

  const contexto = {
    titulo_pagina: "Reserva Realizada",
    participante: participante.nome,
    equipamento: equipamento.nome,
    espaco: espaco.nome,
    data_uso: formata_data_uso(reserva.data_uso),
    periodo: reserva.periodo,
    quantidade: reserva.quantidade,
    status: reserva.status,
  }
  res.render('confirmaReserva', contexto)
}

// gerenciamento de reservas
exports.gerencia = async function (req, res) {
  const reservas = await Reserva.findAll({
    where: {
      status: { [Op.in]: ["PENDENTE", "CONFIRMADA", "CANCELADA"] },
    },
    // ordenação pela data de criação, da mais recente para a mais antiga
    // (opção "order" do Sequelize, equivalente ao ORDER BY do SQL)
    order: [['criada_em', 'DESC']],
  })

  // para cada reserva: participante e espaço pelos métodos do relacionamento,
  // e o equipamento no MongoDB pelo identificador armazenado
  const lista_reservas = []
  for (const reserva of reservas) {
    const participante = await reserva.getParticipante()
    const espaco = await reserva.getEspaco()
    const equipamento = await Equipamento.findById(reserva.equipamento_mongodb_id, ['nome'])

    lista_reservas.push({
      id: reserva.id,
      criada_em: reserva.criada_em.toLocaleDateString('pt-BR'),
      participante: participante.nome,
      espaco: espaco.nome,
      equipamento: equipamento.nome,
      data_uso: formata_data_uso(reserva.data_uso),
      periodo: reserva.periodo,
      quantidade: reserva.quantidade,
      status: reserva.status,
      atualizada_em: reserva.atualizada_em.toLocaleDateString('pt-BR'),
    })
  }

  // quantidade de reservas por espaço, incluindo espaços sem reservas
  const espacos = await Espaco.findAll()
  const reservas_por_espaco = []
  for (const espaco of espacos) {
    const quantidade = await espaco.countReservas()
    reservas_por_espaco.push({ nome: espaco.nome, quantidade: quantidade })
  }

  const contexto = {
    titulo_pagina: "Gerenciamento de Reservas",
    reservas: lista_reservas,
    reservas_por_espaco: reservas_por_espaco,
  }
  res.render('gerenciaReservas', contexto)
}

// altera o status da reserva para PENDENTE e volta para o gerenciamento
exports.pendente = async function (req, res) {
  const id = req.params.id

  await Reserva.update(
    { status: "PENDENTE" },
    { where: { id: id } },
  )

  res.redirect('/reserva/gerencia')
}

// altera o status da reserva para CONFIRMADA e volta para o gerenciamento
exports.confirma = async function (req, res) {
  const id = req.params.id

  await Reserva.update(
    { status: "CONFIRMADA" },
    { where: { id: id } },
  )

  res.redirect('/reserva/gerencia')
}

// altera o status da reserva para CANCELADA e volta para o gerenciamento
exports.cancela = async function (req, res) {
  const id = req.params.id

  await Reserva.update(
    { status: "CANCELADA" },
    { where: { id: id } },
  )

  res.redirect('/reserva/gerencia')
}
