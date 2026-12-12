// importação dos modelos de dados
const Equipamento = require('../model/modelosNaoRelacional.js');
const { Participante, Espaco, Reserva } = require('../model/modelosRelacional.js');

// tela principal: até 6 equipamentos, ordenados por nome
exports.get_tela_principal = async function (req, res) {
  const equipamentos = await Equipamento.find(
    {},
    ['nome', 'categoria', 'quantidade_disponivel'], // _id é retornado em todas as consultas
    { sort: { nome: 1 }, limit: 6 }
  )

  const contexto = {
    titulo_pagina: "Centro de Atividades",
    equipamentos: equipamentos,
    mensagem: "Nenhum equipamento cadastrado.",
  }
  res.render('index', contexto);
}

// pesquisa pelo nome do equipamento, com o índice de texto
exports.post_tela_principal = async function (req, res) {
  const termo = req.body.termo.trim()

  // pesquisa vazia: volta para a tela principal
  if (termo == "") {
    res.redirect('/')
    return
  }

  const equipamentos = await Equipamento.find(
    { $text: { $search: termo } },
    ['nome', 'categoria', 'quantidade_disponivel'],
    { sort: { nome: 1 }, limit: 6 }
  )

  const contexto = {
    titulo_pagina: `Resultados para "${termo}"`,
    termo: termo,
    equipamentos: equipamentos,
    mensagem: `Nenhum equipamento encontrado para "${termo}".`,
  }
  res.render('index', contexto);
}

// povoamento dos bancos de dados (executado uma vez, com os bancos vazios)
exports.povoamento = async function (req, res) {
  // se os bancos já tiverem dados, não repete o povoamento e volta para a tela principal
  const qtd_participantes = await Participante.count()
  const qtd_equipamentos = await Equipamento.countDocuments({})
  if (qtd_participantes > 0 || qtd_equipamentos > 0) {
    res.redirect('/')
    return
  }

  // participantes
  const ana = await Participante.create({
    nome: "Ana Martins",
    email: "ana.martins@centroatividades.com.br",
    telefone: "(81) 99999-1111",
  })
  const carla = await Participante.create({
    nome: "Carla Souza",
    email: "carla.souza@centroatividades.com.br",
    telefone: "(81) 99999-2222",
  })
  const bruno = await Participante.create({
    nome: "Bruno Silva",
    email: "bruno.silva@centroatividades.com.br",
  })

  // espaços
  const auditorio = await Espaco.create({
    nome: "Auditório",
    localizacao: "Térreo",
    capacidade_pessoas: 120,
  })
  const laboratorio = await Espaco.create({
    nome: "Laboratório",
    localizacao: "Bloco B, 2º andar",
    capacidade_pessoas: 30,
  })
  const sala_reunioes = await Espaco.create({
    nome: "Sala de Reuniões",
    localizacao: "1º andar",
    capacidade_pessoas: 12,
  })

  // equipamentos (quantidades: 0, entre 1 e 2, e 3 ou mais)
  await Equipamento.create({
    nome: "Caixa de Som Portátil",
    categoria: "AUDIO",
    quantidade_disponivel: 0,
    detalhes: { potencia: "100 W", bateria: "8 horas", conexao: "Bluetooth" },
  })
  await Equipamento.create({
    nome: "Computador Desktop",
    categoria: "INFORMATICA",
    quantidade_disponivel: 3,
    detalhes: { processador: "Intel Core i5", memoria: "16 GB", armazenamento: "512 GB SSD" },
  })
  await Equipamento.create({
    nome: "Câmera de Vídeo",
    categoria: "VIDEO",
    quantidade_disponivel: 4,
    detalhes: { resolucao: "4K", zoom: "20x óptico" },
  })
  const mesa_som = await Equipamento.create({
    nome: "Mesa de Som",
    categoria: "AUDIO",
    quantidade_disponivel: 3,
    detalhes: { canais: 12, alimentacao: "Bivolt" },
  })
  const microfone = await Equipamento.create({
    nome: "Microfone sem Fio",
    categoria: "AUDIO",
    quantidade_disponivel: 2,
    detalhes: { alcance: "50 metros", bateria: "2 pilhas AA" },
  })
  await Equipamento.create({
    nome: "Monitor",
    categoria: "INFORMATICA",
    quantidade_disponivel: 6,
    detalhes: { tela: "24 polegadas", conexao: "HDMI" },
  })
  const projetor = await Equipamento.create({
    nome: "Projetor Multimídia",
    categoria: "VIDEO",
    quantidade_disponivel: 1,
    detalhes: { lumens: 3500, resolucao: "1920x1080", saidas: "HDMI e VGA" },
  })
  await Equipamento.create({
    nome: "Webcam HD",
    categoria: "VIDEO",
    quantidade_disponivel: 0,
    detalhes: { resolucao: "1080p", microfone: "Embutido" },
  })
  await Equipamento.create({
    nome: "Notebook",
    categoria: "INFORMATICA",
    quantidade_disponivel: 2,
    detalhes: { processador: "Intel Core i7", memoria: "16 GB", tela: "15,6 polegadas" },
  })
  await Equipamento.create({
    nome: "Tablet",
    categoria: "INFORMATICA",
    quantidade_disponivel: 5,
    detalhes: { tela: "10 polegadas", armazenamento: "128 GB" },
  })

  // reservas: uma em cada espaço, um equipamento por reserva e os três status
  await Reserva.create({
    data_uso: "2026-12-15",
    periodo: "TARDE",
    quantidade: 2,
    status: "CONFIRMADA",
    equipamento_mongodb_id: mesa_som.id,
    participante_id: ana.id,
    espaco_id: laboratorio.id,
  })
  await Reserva.create({
    data_uso: "2026-12-16",
    periodo: "NOITE",
    quantidade: 1,
    status: "CANCELADA",
    equipamento_mongodb_id: projetor.id,
    participante_id: carla.id,
    espaco_id: sala_reunioes.id,
  })
  await Reserva.create({
    data_uso: "2026-12-17",
    periodo: "MANHA",
    quantidade: 1,
    status: "PENDENTE",
    equipamento_mongodb_id: microfone.id,
    participante_id: bruno.id,
    espaco_id: auditorio.id,
  })

  // redireciona para a tela principal
  res.redirect('/')
}
