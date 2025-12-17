const { Sequelize } = require ('sequelize'); //ORM Sequelize ;ORM Prisma

const sequelize = new Sequelize(
process.env.DB_NAME,
process.env.DB_USER,
process.env.DB_PASS,
{

    host: process.env.DB_HOST,
    dialect : 'mysql'
}


);

module.exports = sequelize;