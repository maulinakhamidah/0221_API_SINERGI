const sequelize = require('../config/database');
const Divisi = require('./Divisi');
const User = require('./User');
const Kegiatan = require('./Kegiatan');
const Pengumuman = require('./Pengumuman');
const NotulensiRapat = require('./NotulensiRapat');
const IuranKas = require('./IuranKas');
const PerizinanChat = require('./PerizinanChat');
const AbsensiDivisi = require('./AbsensiDivisi');

// Relasi antar tabel sesuai skema RAT SINERGI
Divisi.hasMany(User, { foreignKey: 'id_divisi', onDelete: 'SET NULL' });
User.belongsTo(Divisi, { foreignKey: 'id_divisi' });

Divisi.hasMany(Kegiatan, { foreignKey: 'id_divisi', onDelete: 'SET NULL' });
Kegiatan.belongsTo(Divisi, { foreignKey: 'id_divisi' });

User.hasMany(Kegiatan, { foreignKey: 'id_user_pic', onDelete: 'SET NULL' });
Kegiatan.belongsTo(User, { foreignKey: 'id_user_pic' });

User.hasMany(Pengumuman, { foreignKey: 'id_user', onDelete: 'CASCADE' });
Pengumuman.belongsTo(User, { foreignKey: 'id_user' });

Divisi.hasMany(NotulensiRapat, { foreignKey: 'id_divisi', onDelete: 'SET NULL' });
NotulensiRapat.belongsTo(Divisi, { foreignKey: 'id_divisi' });

User.hasMany(NotulensiRapat, { foreignKey: 'id_user', onDelete: 'SET NULL' });
NotulensiRapat.belongsTo(User, { foreignKey: 'id_user' });

User.hasMany(IuranKas, { foreignKey: 'id_user', onDelete: 'CASCADE' });
IuranKas.belongsTo(User, { foreignKey: 'id_user' });

User.hasMany(PerizinanChat, { foreignKey: 'id_user', onDelete: 'SET NULL' });
PerizinanChat.belongsTo(User, { foreignKey: 'id_user' });

Divisi.hasMany(AbsensiDivisi, { foreignKey: 'id_divisi', onDelete: 'SET NULL' });
AbsensiDivisi.belongsTo(Divisi, { foreignKey: 'id_divisi' });

User.hasMany(AbsensiDivisi, { foreignKey: 'id_user', onDelete: 'SET NULL' });
AbsensiDivisi.belongsTo(User, { foreignKey: 'id_user' });

module.exports = {
  sequelize,
  Divisi,
  User,
  Kegiatan,
  Pengumuman,
  NotulensiRapat,
  IuranKas,
  PerizinanChat,
  AbsensiDivisi
};
