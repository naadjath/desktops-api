// models/Desktop.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Desktop = sequelize.define('Desktop', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  os: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cpu: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Desktop;

