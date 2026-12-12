// importação do modelo de dados
const Equipamento = require('../model/modelosNaoRelacional.js');

// detalhes do equipamento, com todos os pares de chave e valor de "detalhes"
exports.detalhes = async function (req, res) {
  const id = req.params.id
  const equipamento = await Equipamento.findById(id)

  const contexto = {
    titulo_pagina: "Detalhes do Equipamento",
    id: equipamento._id,
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    quantidade_disponivel: equipamento.quantidade_disponivel,
    detalhes: equipamento.detalhes,
  }
  res.render('detalhesEquipamento', contexto)
}

// tela de alteração da quantidade disponível
exports.quantidade_get = async function (req, res) {
  const id = req.params.id
  const equipamento = await Equipamento.findById(id, ['nome', 'quantidade_disponivel'])

  const contexto = {
    titulo_pagina: "Alteração de Quantidade Disponível",
    id: equipamento._id,
    nome: equipamento.nome,
    quantidade_disponivel: equipamento.quantidade_disponivel,
  }
  res.render('alteraQuantidade', contexto)
}

// atualiza apenas a quantidade disponível
exports.quantidade_post = async function (req, res) {
  const id = req.params.id

  await Equipamento.updateOne(
    { _id: id }, // filtro para encontrar o equipamento
    { quantidade_disponivel: req.body.quantidade_disponivel }, // único campo alterado
  )

  res.redirect('/equipamento/detalhes/' + id)
}

// dashboard: contagens feitas por consultas ao banco de dados
exports.dashboard = async function (req, res) {
  const total = await Equipamento.countDocuments({})
  const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 })
  const baixa_disponibilidade = await Equipamento.countDocuments({ quantidade_disponivel: { $gt: 0, $lt: 3 } })
  const disponiveis = await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } })
  const audio = await Equipamento.countDocuments({ categoria: "AUDIO" })
  const video = await Equipamento.countDocuments({ categoria: "VIDEO" })
  const informatica = await Equipamento.countDocuments({ categoria: "INFORMATICA" })

  const contexto = {
    titulo_pagina: "Dashboard de Equipamentos",
    total: total,
    indisponiveis: indisponiveis,
    baixa_disponibilidade: baixa_disponibilidade,
    disponiveis: disponiveis,
    audio: audio,
    video: video,
    informatica: informatica,
  }
  res.render('dashboard', contexto)
}
