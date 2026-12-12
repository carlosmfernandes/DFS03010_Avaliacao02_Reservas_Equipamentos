// modelos de dados do banco não relacional (Mongoose)
const mongoose = require('./serverNaoRelacional.js');

const EquipamentoSchema = new mongoose.Schema({
  // mongoose cria o _id automaticamente (Hexadecimal com 24 caracteres)
  nome: { type: String, required: true },
  categoria: { type: String, required: true }, // AUDIO, VIDEO ou INFORMATICA
  quantidade_disponivel: { type: Number, required: true, min: 0 },
  detalhes: { type: mongoose.Schema.Types.Mixed }, // detalhes diferentes para cada equipamento
}, {
  collection: 'equipamento', // define o nome da coleção
  timestamps: {
    createdAt: 'criado_em', // nome do atributo 'createdAt'
    updatedAt: 'atualizado_em' // nome do atributo 'updatedAt'
  },
})

// índice de texto para a pesquisa pelo nome
EquipamentoSchema.index({ nome: 'text' })

// cria o modelo 'Equipamento' com o schema definido
const Equipamento = mongoose.model('Equipamento', EquipamentoSchema)

module.exports = Equipamento; //exportar o modelo
