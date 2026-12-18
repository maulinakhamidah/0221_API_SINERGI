const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const IuranKas = sequelize.define('iuran_kas', {
  id_iuran: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nama_anggota: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  nim: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  division_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  bulan: {
    type: DataTypes.STRING(30),
    allowNull: false
  },
  jumlah_iuran: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tgl_bayar: {
    type: DataTypes.STRING(40),
    allowNull: false,
    defaultValue: '-'
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'BELUM LUNAS'
  },
  dicatat_oleh: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Bendahara Organisasi'
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'iuran_kas',
  timestamps: true
});

module.exports = IuranKas;
