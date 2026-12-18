const OrgService = require('../services/org.service');

exports.getDivisi = async (req, res, next) => {
  try {
    const data = await OrgService.getDivisi();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getUsers = async (req, res, next) => {
  try {
    const data = await OrgService.getUsers(req.query.search);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// Kegiatan
exports.getKegiatan = async (req, res, next) => {
  try {
    const data = await OrgService.getKegiatan(req.query.search);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.createKegiatan = async (req, res, next) => {
  try {
    const data = await OrgService.createKegiatan(req.body, req.user.id_user);
    res.status(201).json({ success: true, message: 'Kegiatan berhasil ditambahkan', data });
  } catch (err) {
    next(err);
  }
};

exports.updateKegiatan = async (req, res, next) => {
  try {
    const data = await OrgService.updateKegiatan(req.params.id, req.body);
    res.json({ success: true, message: 'Kegiatan diperbarui', data });
  } catch (err) {
    next(err);
  }
};

exports.deleteKegiatan = async (req, res, next) => {
  try {
    await OrgService.deleteKegiatan(req.params.id);
    res.json({ success: true, message: 'Kegiatan berhasil dihapus' });
  } catch (err) {
    next(err);
  }
};

// Pengumuman
exports.getPengumuman = async (req, res, next) => {
  try {
    const data = await OrgService.getPengumuman(req.query.search);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.createPengumuman = async (req, res, next) => {
  try {
    const data = await OrgService.createPengumuman(req.body, req.user.id_user);
    res.status(201).json({ success: true, message: 'Pengumuman diterbitkan', data });
  } catch (err) {
    next(err);
  }
};

exports.updatePengumuman = async (req, res, next) => {
  try {
    const data = await OrgService.updatePengumuman(req.params.id, req.body);
    res.json({ success: true, message: 'Pengumuman diperbarui', data });
  } catch (err) {
    next(err);
  }
};

exports.deletePengumuman = async (req, res, next) => {
  try {
    await OrgService.deletePengumuman(req.params.id);
    res.json({ success: true, message: 'Pengumuman dihapus' });
  } catch (err) {
    next(err);
  }
};

// Notulensi
exports.getNotulensi = async (req, res, next) => {
  try {
    const data = await OrgService.getNotulensi(req.query.division, req.query.search);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.createNotulensi = async (req, res, next) => {
  try {
    const data = await OrgService.createNotulensi(req.body, req.user.id_user);
    res.status(201).json({ success: true, message: 'Notulensi tersimpan', data });
  } catch (err) {
    next(err);
  }
};

exports.updateNotulensi = async (req, res, next) => {
  try {
    const data = await OrgService.updateNotulensi(req.params.id, req.body);
    res.json({ success: true, message: 'Notulensi diperbarui', data });
  } catch (err) {
    next(err);
  }
};

exports.deleteNotulensi = async (req, res, next) => {
  try {
    await OrgService.deleteNotulensi(req.params.id);
    res.json({ success: true, message: 'Notulensi dihapus' });
  } catch (err) {
    next(err);
  }
};

// Iuran Kas
exports.getIuran = async (req, res, next) => {
  try {
    const data = await OrgService.getIuran(req.query.search);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.createIuran = async (req, res, next) => {
  try {
    const data = await OrgService.createIuran(req.body, req.user.id_user);
    res.status(201).json({ success: true, message: 'Iuran kas dicatat', data });
  } catch (err) {
    next(err);
  }
};

exports.updateIuran = async (req, res, next) => {
  try {
    const data = await OrgService.updateIuran(req.params.id, req.body);
    res.json({ success: true, message: 'Data iuran kas diperbarui', data });
  } catch (err) {
    next(err);
  }
};

exports.markIuranLunas = async (req, res, next) => {
  try {
    const data = await OrgService.markIuranLunas(req.params.id, req.body.tanggalBayar);
    res.json({ success: true, message: 'Status iuran diubah ke LUNAS', data });
  } catch (err) {
    next(err);
  }
};

exports.deleteIuran = async (req, res, next) => {
  try {
    await OrgService.deleteIuran(req.params.id);
    res.json({ success: true, message: 'Data iuran kas dihapus' });
  } catch (err) {
    next(err);
  }
};

// Perizinan
exports.getPerizinan = async (req, res, next) => {
  try {
    const data = await OrgService.getPerizinan(req.query.search, req.user);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.createPerizinan = async (req, res, next) => {
  try {
    const data = await OrgService.createPerizinan(req.body, req.user);
    res.status(201).json({ success: true, message: 'Izin berhasil dikirim', data });
  } catch (err) {
    next(err);
  }
};

exports.updatePerizinanStatus = async (req, res, next) => {
  try {
    const data = await OrgService.updatePerizinanStatus(req.params.id, req.body.status);
    res.json({ success: true, message: `Perizinan ${data.status}`, data });
  } catch (err) {
    next(err);
  }
};

exports.deletePerizinan = async (req, res, next) => {
  try {
    await OrgService.deletePerizinan(req.params.id);
    res.json({ success: true, message: 'Perizinan dihapus' });
  } catch (err) {
    next(err);
  }
};

// Presensi
exports.getPresensi = async (req, res, next) => {
  try {
    const data = await OrgService.getPresensi(req.query.search, req.user);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.checkinPresensi = async (req, res, next) => {
  try {
    const result = await OrgService.checkinPresensi(req.body, req.user);
    if (result.updated) {
      return res.json({ success: true, message: 'Presensi berhasil diperbarui', data: result.data });
    }
    return res.status(201).json({ success: true, message: 'Presensi berhasil dicatat', data: result.data });
  } catch (err) {
    next(err);
  }
};

exports.updatePresensi = async (req, res, next) => {
  try {
    const data = await OrgService.updatePresensi(req.params.id, req.body);
    res.json({ success: true, message: 'Status presensi diperbarui', data });
  } catch (err) {
    next(err);
  }
};

exports.deletePresensi = async (req, res, next) => {
  try {
    await OrgService.deletePresensi(req.params.id);
    res.json({ success: true, message: 'Data presensi dihapus' });
  } catch (err) {
    next(err);
  }
};
