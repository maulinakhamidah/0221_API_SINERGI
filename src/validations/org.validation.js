const { body, param } = require('express-validator');

exports.idParam = [
  param('id').isInt({ min: 1 }).withMessage('ID parameter tidak valid')
];

exports.createKegiatan = [
  body().custom((value) => {
    const title = String(value.title || value.judul || '').trim();
    const date = String(value.date || value.tanggal_display || '').trim();
    const location = String(value.location || value.lokasi || '').trim();
    if (!title || !date || !location) {
      throw new Error('Judul, tanggal, dan lokasi kegiatan wajib diisi');
    }
    return true;
  })
];

exports.createPengumuman = [
  body().custom((value) => {
    const title = String(value.title || value.judul || '').trim();
    const content = String(value.content || value.isi || '').trim();
    if (!title || !content) {
      throw new Error('Judul dan isi pengumuman wajib diisi');
    }
    return true;
  })
];

exports.createNotulensi = [
  body().custom((value) => {
    const judulRapat = String(value.judulRapat || value.judul_rapat || '').trim();
    const isiNotulensi = String(value.isiNotulensi || value.isi_notulensi || '').trim();
    if (!judulRapat || !isiNotulensi) {
      throw new Error('Judul rapat dan ringkasan notulensi wajib diisi');
    }
    return true;
  })
];

exports.createIuran = [
  body().custom((value) => {
    const namaAnggota = String(value.namaAnggota || value.nama_anggota || '').trim();
    const nim = String(value.nim || '').trim();
    const jumlahIuran = Number(value.jumlahIuran || value.jumlah_iuran || 0);
    if (!namaAnggota || !nim || jumlahIuran <= 0) {
      throw new Error('Nama anggota, NIM, dan nominal iuran valid wajib diisi');
    }
    return true;
  })
];

exports.createPerizinan = [
  body().custom((value) => {
    const senderName = String(value.senderName || '').trim();
    const agenda = String(value.agenda || '').trim();
    const alasan = String(value.alasan || '').trim();
    if (!senderName || !agenda || !alasan) {
      throw new Error('Nama pengirim, agenda, dan alasan izin wajib diisi');
    }
    return true;
  })
];

exports.checkinPresensi = [
  body().custom((value) => {
    const namaAnggota = String(value.namaAnggota || '').trim();
    if (!namaAnggota) {
      throw new Error('Nama anggota wajib diisi');
    }
    return true;
  })
];
