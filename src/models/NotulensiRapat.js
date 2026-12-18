const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const NotulensiRapat = sequelize.define('notulensi_rapat', {
  id_notulensi: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  judul_rapat: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  division_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  tanggal: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  isi_notulensi: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  nama_sekretaris: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Sekretaris Organisasi'
  },
  nama_file_lampiran: {
    type: DataTypes.STRING(255),
    allowNull: false,
    defaultValue: 'Notulensi_Rapat.pdf'
  },
  file_uri: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  id_divisi: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'notulensi_rapat',
  timestamps: true
});

module.exports = NotulensiRapat;
