const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const { sequelize, User, Divisi } = require('../models');

const JWT_SECRET = () => process.env.JWT_SECRET || 'sinergi_pam_2026_secret_key';
const JWT_REFRESH_SECRET = () => process.env.JWT_REFRESH_SECRET || 'sinergi_pam_2026_refresh_secret';

function toUserPayload(u) {
  return {
    id: String(u.id_user),
    name: u.nama,
    nim: u.nim,
    email: u.email,
    role: u.role,
    noTelepon: u.no_telepon,
    divisionName: u.division_name,
    idDivisi: u.id_divisi
  };
}

function issueTokens(user) {
  const claims = {
    id_user: user.id_user,
    nim: user.nim,
    role: user.role,
    division_name: user.division_name
  };
  const token = jwt.sign(claims, JWT_SECRET(), { expiresIn: '24h' });
  const refreshToken = jwt.sign(claims, JWT_REFRESH_SECRET(), { expiresIn: '7d' });
  return { token, refreshToken };
}

class AuthService {
  static async register(payload) {
    const nama = String(payload.nama || payload.name || '').trim();
    const nim = String(payload.nim || '').trim();
    const password = String(payload.password || '');
    const role = String(payload.role || 'MEMBER').toUpperCase() === 'ADMIN' ? 'ADMIN' : 'MEMBER';
    const divisionName = String(payload.divisionName || payload.division_name || 'Divisi Kominfo').trim();
    const email = String(payload.email || `${nim}@sinergi.umy.ac.id`).trim().toLowerCase();
    const noTelepon = String(payload.no_telepon || payload.noTelepon || '-').trim();

    const t = await sequelize.transaction();
    try {
      const existing = await User.findOne({
        where: { [Op.or]: [{ nim }, { email }] },
        transaction: t,
        lock: true
      });
      if (existing) {
        const err = new Error(existing.nim === nim ? 'NIM sudah terdaftar' : 'Email sudah terdaftar');
        err.statusCode = 409;
        throw err;
      }

      const div = await Divisi.findOne({
        where: { nama_divisi: { [Op.iLike]: `%${divisionName}%` } },
        transaction: t
      });

      const passwordHash = await bcrypt.hash(password, 10);
      const created = await User.create(
        {
          nim,
          nama,
          email,
          password_hash: passwordHash,
          role,
          no_telepon: noTelepon,
          id_divisi: div ? div.id_divisi : null,
          division_name: divisionName
        },
        { transaction: t }
      );

      await t.commit();
      return {
        ...issueTokens(created),
        user: toUserPayload(created)
      };
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  static async login(identifier, password) {
    const cleanId = String(identifier || '').trim();
    const user = await User.findOne({
      where: {
        [Op.or]: [{ nim: cleanId }, { email: cleanId.toLowerCase() }]
      }
    });

    if (!user) {
      const err = new Error('NIM/Email tidak ditemukan');
      err.statusCode = 401;
      throw err;
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      const err = new Error('Password tidak sesuai');
      err.statusCode = 401;
      throw err;
    }

    return {
      ...issueTokens(user),
      user: toUserPayload(user)
    };
  }

  static async refresh(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET());
      const user = await User.findByPk(decoded.id_user);
      if (!user) {
        const err = new Error('User tidak ditemukan');
        err.statusCode = 401;
        throw err;
      }
      return {
        ...issueTokens(user),
        user: toUserPayload(user)
      };
    } catch (err) {
      if (!err.statusCode) {
        err.statusCode = 403;
        err.message = 'Refresh token tidak valid atau kadaluarsa';
      }
      throw err;
    }
  }

  static async getProfile(userId) {
    const user = await User.findByPk(userId);
    if (!user) {
      const err = new Error('User tidak ditemukan');
      err.statusCode = 404;
      throw err;
    }
    return toUserPayload(user);
  }
}

module.exports = AuthService;
