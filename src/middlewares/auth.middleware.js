const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Akses ditolak, token autentikasi tidak ditemukan'
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sinergi_pam_2026_secret_key');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: 'Token tidak valid atau sudah kedaluwarsa'
    });
  }
};

const requireAdmin = (req, res, next) => {
  if (!req.user || String(req.user.role).toUpperCase() !== 'ADMIN') {
    return res.status(403).json({
      success: false,
      message: 'Hak akses ditolak: khusus pengurus Admin'
    });
  }
  next();
};

module.exports = { verifyToken, requireAdmin };
