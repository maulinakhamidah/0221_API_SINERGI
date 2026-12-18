const AuthService = require('../services/auth.service');

exports.register = async (req, res, next) => {
  try {
    const result = await AuthService.register(req.body);
    return res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      ...result
    });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ success: false, message: err.message });
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const identifier = req.body.nim || req.body.email || req.body.identifier;
    const result = await AuthService.login(identifier, req.body.password);
    return res.json({
      success: true,
      message: 'Login berhasil',
      ...result
    });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ success: false, message: err.message });
    }
    next(err);
  }
};

exports.refresh = async (req, res) => {
  try {
    const result = await AuthService.refresh(req.body.refreshToken);
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(err.statusCode || 403).json({ success: false, message: err.message });
  }
};

exports.me = async (req, res, next) => {
  try {
    const data = await AuthService.getProfile(req.user.id_user);
    return res.json({ success: true, data });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ success: false, message: err.message });
    }
    next(err);
  }
};
