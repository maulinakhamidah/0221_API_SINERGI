const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('users', {
  id_user: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nim: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true
  },
  nama: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  password_hash: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  role: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'MEMBER'
  },
  no_telepon: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: '-'
  },
  id_divisi: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  division_name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Divisi Kominfo'
  }
}, {
  tableName: 'users',
  timestamps: true
});

module.exports = User;
