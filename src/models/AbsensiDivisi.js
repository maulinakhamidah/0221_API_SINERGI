const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AbsensiDivisi = sequelize.define('absensi_divisi', {
  id_absensi: {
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
  tanggal: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  jam_presensi: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: '-'
  },
  agenda_kegiatan: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  status_kehadiran: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'HADIR'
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
  tableName: 'absensi_divisi',
  timestamps: true
});

module.exports = AbsensiDivisi;
