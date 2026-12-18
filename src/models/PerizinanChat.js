const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PerizinanChat = sequelize.define('perizinan_chat', {
  id_perizinan: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  sender_name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  sender_nim: {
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
  jam: {
    type: DataTypes.STRING(30),
    allowNull: false
  },
  agenda: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  alasan: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  tipe_izin: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'Menunggu'
  },
  waktu_kirim: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'Baru saja'
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'perizinan_chat',
  timestamps: true
});

module.exports = PerizinanChat;
