const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Divisi = sequelize.define('divisi', {
  id_divisi: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nama_divisi: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  deskripsi: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  koordinator: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Koordinator Divisi'
  },
  kuota: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 20
  }
}, {
  tableName: 'divisi',
  timestamps: true
});

module.exports = Divisi;
