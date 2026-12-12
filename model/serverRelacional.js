// conexão com o banco de dados relacional (MySQL) com Sequelize
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'reservas_equipamentos', // banco de dados (criado previamente no MySQL)
  'fullstack',
  'senha_fullstack',
  {
    host: 'localhost',
    dialect: 'mysql'
  }
);

sequelize.authenticate().then(() => {
  console.log('Conexão com banco de dados relacional estabelecida com sucesso.');
}).catch((error) => {
  console.error('Erro ao se conectar ao banco de dados relacional: ', error);
});

module.exports = sequelize;
