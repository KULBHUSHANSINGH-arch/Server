const { Sequelize, DataTypes } = require("sequelize");
const dbConfig = require("../config/db.config");

const sequelize = new Sequelize(dbConfig.db, dbConfig.USER, dbConfig.password, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    pool: dbConfig.pool,
});

const db = {}
db.Sequelize = Sequelize;
db.sequelize = sequelize;


// db.Issue = require('./')(sequelize, DataTypes)//;
module.exports = db;