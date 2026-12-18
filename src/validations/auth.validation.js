const { body } = require('express-validator');

exports.register = [
  body('password')
    .isString()
    .isLength({ min: 6 })
    .withMessage('Password minimal 6 karakter'),
  body('nim')
    .trim()
    .isLength({ min: 5 })
    .withMessage('NIM minimal 5 karakter'),
  body().custom((value) => {
    const nama = String(value.nama || value.name || '').trim();
    if (!nama || nama.length < 3) {
      throw new Error('Nama minimal 3 karakter');
    }
    return true;
  })
];

exports.login = [
  body().custom((value) => {
    const identifier = String(value.nim || value.email || value.identifier || '').trim();
    if (!identifier) {
      throw new Error('NIM atau email wajib diisi');
    }
    return true;
  }),
  body('password').notEmpty().withMessage('Password wajib diisi')
];

exports.refresh = [
  body('refreshToken').notEmpty().withMessage('Refresh token wajib dikirim')
];
