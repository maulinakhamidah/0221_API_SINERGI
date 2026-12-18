const { Op } = require('sequelize');
const {
  Divisi,
  User,
  Kegiatan,
  Pengumuman,
  NotulensiRapat,
  IuranKas,
  PerizinanChat,
  AbsensiDivisi
} = require('../models');

const mapUser = (u) => ({
  id: String(u.id_user),
  name: u.nama,
  nim: u.nim,
  email: u.email,
  role: u.role,
  noTelepon: u.no_telepon,
  divisionName: u.division_name
});

const mapEvent = (k) => ({
  id: String(k.id_kegiatan),
  title: k.judul,
  date: k.tanggal_display,
  location: k.lokasi,
  status: k.status
});

const mapAnnouncement = (p) => ({
  id: String(p.id_pengumuman),
  title: p.judul,
  content: p.isi,
  date: p.tanggal,
  kategori: p.kategori,
  prioritas: p.prioritas
});

const mapNotulensi = (n) => ({
  id: String(n.id_notulensi),
  judulRapat: n.judul_rapat,
  divisionName: n.division_name,
  tanggal: n.tanggal,
  isiNotulensi: n.isi_notulensi,
  namaSekretaris: n.nama_sekretaris,
  namaFileLampiran: n.nama_file_lampiran,
  fileUri: n.file_uri
});

const mapIuran = (i) => ({
  id: String(i.id_iuran),
  namaAnggota: i.nama_anggota,
  nim: i.nim,
  divisionName: i.division_name,
  jumlahIuran: i.jumlah_iuran,
  bulan: i.bulan,
  tanggalBayar: i.tgl_bayar,
  status: i.status,
  dicatatOleh: i.dicatat_oleh
});

const mapPerizinan = (p) => ({
  id: String(p.id_perizinan),
  senderName: p.sender_name,
  senderNim: p.sender_nim,
  divisionName: p.division_name,
  tanggal: p.tanggal,
  jam: p.jam,
  agenda: p.agenda,
  alasan: p.alasan,
  tipeIzin: p.tipe_izin,
  status: p.status,
  waktuKirim: p.waktu_kirim
});

const mapAbsensi = (a) => ({
  id: String(a.id_absensi),
  namaAnggota: a.nama_anggota,
  nim: a.nim,
  divisionName: a.division_name,
  tanggal: a.tanggal,
  jamPresensi: a.jam_presensi,
  agendaKegiatan: a.agenda_kegiatan,
  statusKehadiran: a.status_kehadiran
});

function notFound(message) {
  const err = new Error(message);
  err.statusCode = 404;
  return err;
}

class OrgService {
  // ---- DIVISI & USERS ----
  static async getDivisi() {
    return Divisi.findAll({ order: [['id_divisi', 'ASC']] });
  }

  static async getUsers(search) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { nama: { [Op.iLike]: `%${search}%` } },
        { nim: { [Op.iLike]: `%${search}%` } },
        { division_name: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await User.findAll({ where, order: [['id_user', 'ASC']] });
    return rows.map(mapUser);
  }

  // ---- KEGIATAN (CRUDS) ----
  static async getKegiatan(search) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { judul: { [Op.iLike]: `%${search}%` } },
        { lokasi: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await Kegiatan.findAll({ where, order: [['id_kegiatan', 'DESC']] });
    return rows.map(mapEvent);
  }

  static async createKegiatan(body, userId) {
    const created = await Kegiatan.create({
      judul: String(body.title || body.judul || '').trim(),
      tanggal_display: String(body.date || body.tanggal_display || '').trim(),
      lokasi: String(body.location || body.lokasi || '').trim(),
      status: body.status || 'Direncanakan',
      id_user_pic: userId
    });
    return mapEvent(created);
  }

  static async updateKegiatan(id, body) {
    const item = await Kegiatan.findByPk(id);
    if (!item) throw notFound('Kegiatan tidak ditemukan');
    await item.update({
      judul: body.title || body.judul || item.judul,
      tanggal_display: body.date || body.tanggal_display || item.tanggal_display,
      lokasi: body.location || body.lokasi || item.lokasi,
      status: body.status || item.status
    });
    return mapEvent(item);
  }

  static async deleteKegiatan(id) {
    const item = await Kegiatan.findByPk(id);
    if (!item) throw notFound('Kegiatan tidak ditemukan');
    await item.destroy();
  }

  // ---- PENGUMUMAN (CRUDS) ----
  static async getPengumuman(search) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { judul: { [Op.iLike]: `%${search}%` } },
        { isi: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await Pengumuman.findAll({ where, order: [['id_pengumuman', 'DESC']] });
    return rows.map(mapAnnouncement);
  }

  static async createPengumuman(body, userId) {
    const created = await Pengumuman.create({
      judul: String(body.title || body.judul || '').trim(),
      isi: String(body.content || body.isi || '').trim(),
      tanggal: String(body.date || body.tanggal || 'Hari ini').trim(),
      kategori: body.kategori || 'Umum',
      prioritas: body.prioritas || 'Info',
      id_user: userId
    });
    return mapAnnouncement(created);
  }

  static async updatePengumuman(id, body) {
    const item = await Pengumuman.findByPk(id);
    if (!item) throw notFound('Pengumuman tidak ditemukan');
    await item.update({
      judul: body.title || body.judul || item.judul,
      isi: body.content || body.isi || item.isi,
      tanggal: body.date || body.tanggal || item.tanggal,
      kategori: body.kategori || item.kategori,
      prioritas: body.prioritas || item.prioritas
    });
    return mapAnnouncement(item);
  }

  static async deletePengumuman(id) {
    const item = await Pengumuman.findByPk(id);
    if (!item) throw notFound('Pengumuman tidak ditemukan');
    await item.destroy();
  }

  // ---- NOTULENSI (CRUDS) ----
  static async getNotulensi(division, search) {
    const where = {};
    if (division) {
      where.division_name = { [Op.iLike]: `%${division}%` };
    }
    if (search) {
      where[Op.or] = [
        { judul_rapat: { [Op.iLike]: `%${search}%` } },
        { isi_notulensi: { [Op.iLike]: `%${search}%` } },
        { division_name: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await NotulensiRapat.findAll({ where, order: [['id_notulensi', 'DESC']] });
    return rows.map(mapNotulensi);
  }

  static async createNotulensi(body, userId) {
    const created = await NotulensiRapat.create({
      judul_rapat: String(body.judulRapat || body.judul_rapat || '').trim(),
      division_name: body.divisionName || body.division_name || 'Ketua & BPH',
      tanggal: body.tanggal || 'Hari ini',
      isi_notulensi: String(body.isiNotulensi || body.isi_notulensi || '').trim(),
      nama_sekretaris: body.namaSekretaris || 'Sekretaris Organisasi',
      nama_file_lampiran: body.namaFileLampiran || 'Notulensi_Rapat.pdf',
      file_uri: body.fileUri || null,
      id_user: userId
    });
    return mapNotulensi(created);
  }

  static async updateNotulensi(id, body) {
    const item = await NotulensiRapat.findByPk(id);
    if (!item) throw notFound('Notulensi tidak ditemukan');
    await item.update({
      judul_rapat: body.judulRapat || body.judul_rapat || item.judul_rapat,
      division_name: body.divisionName || body.division_name || item.division_name,
      tanggal: body.tanggal || item.tanggal,
      isi_notulensi: body.isiNotulensi || body.isi_notulensi || item.isi_notulensi,
      nama_sekretaris: body.namaSekretaris || item.nama_sekretaris,
      nama_file_lampiran: body.namaFileLampiran || item.nama_file_lampiran,
      file_uri: body.fileUri !== undefined ? body.fileUri : item.file_uri
    });
    return mapNotulensi(item);
  }

  static async deleteNotulensi(id) {
    const item = await NotulensiRapat.findByPk(id);
    if (!item) throw notFound('Notulensi tidak ditemukan');
    await item.destroy();
  }

  // ---- IURAN KAS (CRUDS) ----
  static async getIuran(search) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { nama_anggota: { [Op.iLike]: `%${search}%` } },
        { nim: { [Op.iLike]: `%${search}%` } },
        { division_name: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await IuranKas.findAll({ where, order: [['id_iuran', 'DESC']] });
    return rows.map(mapIuran);
  }

  static async createIuran(body, userId) {
    const created = await IuranKas.create({
      nama_anggota: String(body.namaAnggota || body.nama_anggota || '').trim(),
      nim: String(body.nim || '').trim(),
      division_name: body.divisionName || 'Divisi Kominfo',
      bulan: body.bulan || 'November 2026',
      jumlah_iuran: Number(body.jumlahIuran || body.jumlah_iuran || 0),
      tgl_bayar: body.tanggalBayar || 'Hari ini',
      status: body.status || 'LUNAS',
      dicatat_oleh: body.dicatatOleh || 'Bendahara Organisasi',
      id_user: userId
    });
    return mapIuran(created);
  }

  static async updateIuran(id, body) {
    const item = await IuranKas.findByPk(id);
    if (!item) throw notFound('Data iuran tidak ditemukan');
    await item.update({
      nama_anggota: body.namaAnggota || body.nama_anggota || item.nama_anggota,
      nim: body.nim || item.nim,
      division_name: body.divisionName || item.division_name,
      bulan: body.bulan || item.bulan,
      jumlah_iuran: body.jumlahIuran !== undefined ? Number(body.jumlahIuran) : item.jumlah_iuran,
      tgl_bayar: body.tanggalBayar || item.tgl_bayar,
      status: body.status || item.status
    });
    return mapIuran(item);
  }

  static async markIuranLunas(id, tanggalBayar) {
    const item = await IuranKas.findByPk(id);
    if (!item) throw notFound('Data iuran tidak ditemukan');
    await item.update({
      status: 'LUNAS',
      tgl_bayar: tanggalBayar || '23 Nov 2026'
    });
    return mapIuran(item);
  }

  static async deleteIuran(id) {
    const item = await IuranKas.findByPk(id);
    if (!item) throw notFound('Data iuran tidak ditemukan');
    await item.destroy();
  }

  // ---- PERIZINAN CHAT (CRUDS) ----
  static async getPerizinan(search, user) {
    const where = {};
    const isAdminOrBph =
      String(user?.role || '').toUpperCase() === 'ADMIN' ||
      String(user?.division_name || '').toLowerCase().includes('bph');
    if (!isAdminOrBph && user?.nim) {
      where.sender_nim = user.nim;
    }
    if (search) {
      where[Op.or] = [
        { sender_name: { [Op.iLike]: `%${search}%` } },
        { agenda: { [Op.iLike]: `%${search}%` } },
        { alasan: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await PerizinanChat.findAll({ where, order: [['id_perizinan', 'DESC']] });
    return rows.map(mapPerizinan);
  }

  static async createPerizinan(body, user) {
    const created = await PerizinanChat.create({
      sender_name: String(body.senderName || '').trim(),
      sender_nim: String(body.senderNim || user.nim || '').trim(),
      division_name: body.divisionName || user.division_name || 'Divisi Kominfo',
      tanggal: body.tanggal || 'Hari ini',
      jam: body.jam || '16:00 WIB',
      agenda: String(body.agenda || '').trim(),
      alasan: String(body.alasan || '').trim(),
      tipe_izin: body.tipeIzin || 'Izin Kuliah',
      status: body.status || 'Menunggu',
      waktu_kirim: body.waktuKirim || 'Baru saja',
      id_user: user.id_user
    });
    return mapPerizinan(created);
  }

  static async updatePerizinanStatus(id, status) {
    const item = await PerizinanChat.findByPk(id);
    if (!item) throw notFound('Data perizinan tidak ditemukan');

    const newStatus = status === 'Ditolak' ? 'Ditolak' : 'Disetujui';
    await item.update({ status: newStatus });

    if (newStatus === 'Disetujui') {
      const targetPresensiStatus = item.tipe_izin.toLowerCase().includes('sakit') ? 'SAKIT' : 'IZIN';
      const existingAbsen = await AbsensiDivisi.findOne({ where: { nim: item.sender_nim } });
      if (existingAbsen) {
        await existingAbsen.update({ status_kehadiran: targetPresensiStatus });
      }
    }
    return mapPerizinan(item);
  }

  static async deletePerizinan(id) {
    const item = await PerizinanChat.findByPk(id);
    if (!item) throw notFound('Data perizinan tidak ditemukan');
    await item.destroy();
  }

  // ---- PRESENSI / ABSENSI (CRUDS) ----
  static async getPresensi(search, user) {
    const where = {};
    const isAdminOrBph =
      String(user?.role || '').toUpperCase() === 'ADMIN' ||
      String(user?.division_name || '').toLowerCase().includes('bph');
    if (!isAdminOrBph && user?.nim) {
      where.nim = user.nim;
    }
    if (search) {
      where[Op.or] = [
        { nama_anggota: { [Op.iLike]: `%${search}%` } },
        { division_name: { [Op.iLike]: `%${search}%` } },
        { status_kehadiran: { [Op.iLike]: `%${search}%` } }
      ];
    }
    const rows = await AbsensiDivisi.findAll({ where, order: [['id_absensi', 'ASC']] });
    return rows.map(mapAbsensi);
  }

  static async checkinPresensi(body, user) {
    const namaAnggota = String(body.namaAnggota || '').trim();
    const nim = String(body.nim || user.nim || '').trim();
    const existing = await AbsensiDivisi.findOne({ where: { nim } });
    if (existing) {
      await existing.update({
        status_kehadiran: body.statusKehadiran || 'HADIR',
        jam_presensi: body.jamPresensi || '16:25 WIB',
        tanggal: body.tanggal || existing.tanggal
      });
      return { updated: true, data: mapAbsensi(existing) };
    }
    const created = await AbsensiDivisi.create({
      nama_anggota: namaAnggota,
      nim,
      division_name: body.divisionName || user.division_name || 'Divisi Kominfo',
      tanggal: body.tanggal || '23 Nov 2026',
      jam_presensi: body.jamPresensi || '16:25 WIB',
      agenda_kegiatan: body.agendaKegiatan || 'Rapat Pleno BPH & Divisi',
      status_kehadiran: body.statusKehadiran || 'HADIR',
      id_user: user.id_user
    });
    return { updated: false, data: mapAbsensi(created) };
  }

  static async updatePresensi(id, body) {
    const item = await AbsensiDivisi.findByPk(id);
    if (!item) throw notFound('Data presensi tidak ditemukan');
    await item.update({
      status_kehadiran: body.statusKehadiran || item.status_kehadiran,
      jam_presensi: body.jamPresensi || item.jam_presensi
    });
    return mapAbsensi(item);
  }

  static async deletePresensi(id) {
    const item = await AbsensiDivisi.findByPk(id);
    if (!item) throw notFound('Data presensi tidak ditemukan');
    await item.destroy();
  }
}

module.exports = OrgService;
