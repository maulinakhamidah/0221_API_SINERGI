const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Kegiatan = sequelize.define('kegiatan', {
  id_kegiatan: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  judul: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  tanggal_display: {
    type: DataTypes.STRING(60),
    allowNull: false
  },
  tgl_mulai: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  tgl_selesai: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  lokasi: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'Direncanakan'
  },
  id_divisi: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  id_user_pic: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'kegiatan',
  timestamps: true
});

module.exports = Kegiatan;
