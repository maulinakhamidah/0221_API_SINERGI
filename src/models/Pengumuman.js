const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pengumuman = sequelize.define('pengumuman', {
  id_pengumuman: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  judul: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  isi: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  kategori: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'Umum'
  },
  prioritas: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'Info'
  },
  tanggal: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'pengumuman',
  timestamps: true
});

module.exports = Pengumuman;
