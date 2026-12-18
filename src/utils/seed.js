const bcrypt = require('bcrypt');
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

async function seedInitialData() {
  const divCount = await Divisi.count();
  if (divCount === 0) {
    await Divisi.bulkCreate([
      { nama_divisi: 'Ketua & BPH', deskripsi: 'Badan Pengurus Harian inti organisasi', koordinator: 'Maulina Khamidah', kuota: 10 },
      { nama_divisi: 'Divisi Kominfo', deskripsi: 'Komunikasi, informasi, media sosial, dan dokumentasi', koordinator: 'Ahmad Arsyad', kuota: 25 },
      { nama_divisi: 'Divisi PSDM', deskripsi: 'Pengembangan sumber daya mahasiswa dan kaderisasi', koordinator: 'Rania Dewi Wicaksono', kuota: 25 },
      { nama_divisi: 'Divisi Hubungan Masyarakat', deskripsi: 'Relasi eksternal, sponsorship, dan kemitraan kampus', koordinator: 'Budi Santoso', kuota: 25 },
      { nama_divisi: 'Divisi Dana Usaha', deskripsi: 'Penggalangan dana mandiri dan kewirausahaan', koordinator: 'Kevin Sanjaya', kuota: 20 },
      { nama_divisi: 'Divisi Minat & Bakat', deskripsi: 'Pengembangan kreativitas, seni, dan olahraga anggota', koordinator: 'Bagas Firmansyah', kuota: 20 }
    ]);
  }

  const allDivisions = await Divisi.findAll();
  const findDivId = (name) => {
    const match = allDivisions.find(
      (d) =>
        d.nama_divisi.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(d.nama_divisi.toLowerCase())
    );
    return match ? match.id_divisi : null;
  };

  const userCount = await User.count();
  if (userCount === 0) {
    const maulinaPass = await bcrypt.hash('maulina221', 10);
    const arsyadPass = await bcrypt.hash('arsyad101', 10);
    const raniaPass = await bcrypt.hash('rania150', 10);
    const budiPass = await bcrypt.hash('budi188', 10);

    await User.bulkCreate([
      {
        nim: '20240140221',
        nama: 'Maulina Khamidah',
        email: 'maulina@sinergi.umy.ac.id',
        password_hash: maulinaPass,
        role: 'ADMIN',
        no_telepon: '081234567890',
        id_divisi: findDivId('Ketua & BPH'),
        division_name: 'Ketua & BPH'
      },
      {
        nim: '20240140101',
        nama: 'Ahmad Arsyad',
        email: 'ahmad@sinergi.umy.ac.id',
        password_hash: arsyadPass,
        role: 'MEMBER',
        no_telepon: '081234567891',
        id_divisi: findDivId('Divisi Kominfo'),
        division_name: 'Divisi Kominfo'
      },
      {
        nim: '20240140150',
        nama: 'Rania Dewi Wicaksono',
        email: 'rania@sinergi.umy.ac.id',
        password_hash: raniaPass,
        role: 'MEMBER',
        no_telepon: '081234567892',
        id_divisi: findDivId('Divisi PSDM'),
        division_name: 'Divisi PSDM'
      },
      {
        nim: '20240140188',
        nama: 'Budi Santoso',
        email: 'budi@sinergi.umy.ac.id',
        password_hash: budiPass,
        role: 'MEMBER',
        no_telepon: '081234567893',
        id_divisi: findDivId('Divisi Hubungan Masyarakat'),
        division_name: 'Divisi Hubungan Masyarakat'
      }
    ]);
  }

  const adminUser = await User.findOne({ where: { role: 'ADMIN' } });
  const adminId = adminUser ? adminUser.id_user : null;

  if ((await Kegiatan.count()) === 0) {
    await Kegiatan.bulkCreate([
      {
        judul: 'Rapat Kerja Tahunan Organisasi',
        tanggal_display: '15 November 2026',
        lokasi: 'Auditorium Gedung D',
        status: 'Direncanakan',
        id_divisi: findDivId('Ketua & BPH'),
        id_user_pic: adminId
      },
      {
        judul: 'Workshop Mobile Programming (Jetpack Compose)',
        tanggal_display: '22 November 2026',
        lokasi: 'Lab Komputer 3',
        status: 'Berlangsung',
        id_divisi: findDivId('Divisi Kominfo'),
        id_user_pic: adminId
      },
      {
        judul: 'Malam Keakraban (Makrab) Anggota Baru',
        tanggal_display: '05 Desember 2026',
        lokasi: 'Kaliurang Camping Ground',
        status: 'Direncanakan',
        id_divisi: findDivId('Divisi PSDM'),
        id_user_pic: adminId
      }
    ]);
  }

  if ((await Pengumuman.count()) === 0) {
    await Pengumuman.bulkCreate([
      {
        judul: 'Pendaftaran Panitia Seminar Nasional 2026',
        isi: 'Dibutuhkan panitia untuk divisi Acara, Humas, dan Perlengkapan. Pendaftaran dibuka hingga 15 November.',
        kategori: 'Acara',
        prioritas: 'Urgent',
        tanggal: '06 Nov 2026',
        id_user: adminId
      },
      {
        judul: 'Pembayaran Iuran Kas Bulanan',
        isi: 'Batas waktu pembayaran kas wajib anggota bulan November adalah tanggal 20. Harap disetorkan ke bendahara divisi.',
        kategori: 'Administrasi',
        prioritas: 'Penting',
        tanggal: '04 Nov 2026',
        id_user: adminId
      },
      {
        judul: 'Briefing Persiapan Bakti Sosial',
        isi: 'Briefing umum persiapan baksos akan dilaksanakan pada hari Jumat pukul 16.00 WIB via Google Meet.',
        kategori: 'Rapat',
        prioritas: 'Info',
        tanggal: '02 Nov 2026',
        id_user: adminId
      }
    ]);
  }

  const defaultNotulensi = [
    {
      judul_rapat: 'Rapat Pleno Program Kerja Semester Genap',
      division_name: 'Ketua & BPH',
      tanggal: '20 Nov 2026',
      isi_notulensi: 'Penyelarasan target kepengurusan, penetapan tanggal pelaksanaan seminar nasional, dan pengesahan SOP pelaporan pertanggungjawaban divisi.',
      nama_sekretaris: 'Sekretaris Umum',
      nama_file_lampiran: 'Notulensi_Pleno_BPH_Nov.pdf'
    },
    {
      judul_rapat: 'Rapat Koordinasi Media Publikasi & Branding',
      division_name: 'Divisi Kominfo',
      tanggal: '18 Nov 2026',
      isi_notulensi: 'Penyusunan jadwal konten media sosial, pembuatan template feed Instagram organisasi, dan pembagian tugas dokumentasi kegiatan.',
      nama_sekretaris: 'Sekretaris Divisi Kominfo',
      nama_file_lampiran: 'Notulensi_Kominfo_Media.pdf'
    },
    {
      judul_rapat: 'Rapat Perancangan Pelatihan Leadership Mahasiswa',
      division_name: 'Divisi PSDM',
      tanggal: '16 Nov 2026',
      isi_notulensi: 'Penyusunan modul pelatihan kepemimpinan, konfirmasi kehadiran pemateri, dan teknis presensi kehadiran peserta.',
      nama_sekretaris: 'Sekretaris Divisi PSDM',
      nama_file_lampiran: 'Notulensi_PSDM_Leadership.pdf'
    },
    {
      judul_rapat: 'Rapat Kemitraan Eksternal & Sponsorship',
      division_name: 'Divisi Hubungan Masyarakat',
      tanggal: '14 Nov 2026',
      isi_notulensi: 'Pemetaan calon sponsor kegiatan, penyebaran proposal ke instansi mitra, dan alur komunikasi perizinan tempat kampus.',
      nama_sekretaris: 'Sekretaris Divisi Humas',
      nama_file_lampiran: 'Notulensi_Humas_Kemitraan.pdf'
    },
    {
      judul_rapat: 'Rapat Strategi Bazaar & Penggalangan Dana Usaha',
      division_name: 'Divisi Dana Usaha',
      tanggal: '12 Nov 2026',
      isi_notulensi: 'Penentuan produk merchandise himpunan, pembagian jadwal piket stand bazar kampus, dan target pemasukan dana usaha.',
      nama_sekretaris: 'Sekretaris Divisi Dana Usaha',
      nama_file_lampiran: 'Notulensi_Danus_Bazaar.pdf'
    },
    {
      judul_rapat: 'Rapat Persiapan Pekan Olahraga & Seni Mahasiswa',
      division_name: 'Divisi Minat & Bakat',
      tanggal: '10 Nov 2026',
      isi_notulensi: 'Pendataan cabang lomba futsal, badminton, dan akustik, penyewaan lapangan, serta penjadwalan latihan rutin anggota.',
      nama_sekretaris: 'Sekretaris Divisi Minat & Bakat',
      nama_file_lampiran: 'Notulensi_Miba_Porseni.pdf'
    }
  ];

  for (const item of defaultNotulensi) {
    const existsForDiv = await NotulensiRapat.findOne({ where: { division_name: item.division_name } });
    if (!existsForDiv) {
      await NotulensiRapat.create({
        ...item,
        id_divisi: findDivId(item.division_name),
        id_user: adminId
      });
    }
  }

  if ((await IuranKas.count()) === 0) {
    await IuranKas.bulkCreate([
      { nama_anggota: 'Maulina Khamidah', nim: '20240140221', division_name: 'Ketua & BPH', jumlah_iuran: 25000, bulan: 'November 2026', tgl_bayar: '10 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Umum', id_user: adminId },
      { nama_anggota: 'Siti Nurhaliza', nim: '20240140225', division_name: 'Ketua & BPH', jumlah_iuran: 25000, bulan: 'November 2026', tgl_bayar: '11 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Umum' },
      { nama_anggota: 'Ahmad Arsyad', nim: '20240140101', division_name: 'Divisi Kominfo', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '12 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Kominfo' },
      { nama_anggota: 'Fikri Ramadhan', nim: '20240140105', division_name: 'Divisi Kominfo', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '14 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Kominfo' },
      { nama_anggota: 'Dimas Prasetyo', nim: '20240140109', division_name: 'Divisi Kominfo', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '-', status: 'BELUM LUNAS', dicatat_oleh: 'Bendahara Kominfo' },
      { nama_anggota: 'Rania Dewi Wicaksono', nim: '20240140150', division_name: 'Divisi PSDM', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '15 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara PSDM' },
      { nama_anggota: 'Farhan Maulana', nim: '20240140156', division_name: 'Divisi PSDM', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '17 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara PSDM' },
      { nama_anggota: 'Nadia Safitri', nim: '20240140160', division_name: 'Divisi PSDM', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '-', status: 'BELUM LUNAS', dicatat_oleh: 'Bendahara PSDM' },
      { nama_anggota: 'Cindy Claudia', nim: '20240140192', division_name: 'Divisi Hubungan Masyarakat', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '16 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Humas' },
      { nama_anggota: 'Ilham Pratama', nim: '20240140195', division_name: 'Divisi Hubungan Masyarakat', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '18 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Humas' },
      { nama_anggota: 'Budi Santoso', nim: '20240140188', division_name: 'Divisi Hubungan Masyarakat', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '-', status: 'BELUM LUNAS', dicatat_oleh: 'Bendahara Humas' },
      { nama_anggota: 'Kevin Sanjaya', nim: '20240140202', division_name: 'Divisi Dana Usaha', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '13 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Danus' },
      { nama_anggota: 'Zahra Amelia', nim: '20240140205', division_name: 'Divisi Dana Usaha', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '-', status: 'BELUM LUNAS', dicatat_oleh: 'Bendahara Danus' },
      { nama_anggota: 'Bagas Firmansyah', nim: '20240140212', division_name: 'Divisi Minat & Bakat', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '14 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Miba' },
      { nama_anggota: 'Dinda Kirana', nim: '20240140218', division_name: 'Divisi Minat & Bakat', jumlah_iuran: 20000, bulan: 'November 2026', tgl_bayar: '19 Nov 2026', status: 'LUNAS', dicatat_oleh: 'Bendahara Miba' }
    ]);
  }

  if ((await PerizinanChat.count()) === 0) {
    await PerizinanChat.bulkCreate([
      {
        sender_name: 'Ahmad Arsyad',
        sender_nim: '20240140101',
        division_name: 'Divisi Kominfo',
        tanggal: '23 Nov 2026',
        jam: '16:00 WIB',
        agenda: 'Rapat Koordinasi Media Sosial',
        alasan: 'Mohon izin belum bisa hadir karena bentrok praktikum pemrograman jaringan di Lab Komputer 2.',
        tipe_izin: 'Izin Kuliah',
        status: 'Disetujui',
        waktu_kirim: '15:30 WIB'
      },
      {
        sender_name: 'Nadia Safitri',
        sender_nim: '20240140160',
        division_name: 'Divisi PSDM',
        tanggal: '23 Nov 2026',
        jam: '16:00 WIB',
        agenda: 'Evaluasi Program Kerja PSDM',
        alasan: 'Kondisi badan sedang demam dan flu, istirahat dokter di asrama kampus.',
        tipe_izin: 'Sakit',
        status: 'Disetujui',
        waktu_kirim: '15:40 WIB'
      },
      {
        sender_name: 'Kevin Sanjaya',
        sender_nim: '20240140202',
        division_name: 'Divisi Dana Usaha',
        tanggal: '24 Nov 2026',
        jam: '19:00 WIB',
        agenda: 'Briefing Sponsorship Seminar',
        alasan: 'Menghadiri agenda musyawarah keluarga besar di luar kota.',
        tipe_izin: 'Keluarga',
        status: 'Menunggu',
        waktu_kirim: '16:10 WIB'
      }
    ]);
  }

  if ((await AbsensiDivisi.count()) === 0) {
    await AbsensiDivisi.bulkCreate([
      { nama_anggota: 'Maulina Khamidah', nim: '20240140221', division_name: 'Ketua & BPH', tanggal: '23 Nov 2026', jam_presensi: '15:55 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Ketua & BPH') },
      { nama_anggota: 'Siti Nurhaliza', nim: '20240140225', division_name: 'Ketua & BPH', tanggal: '23 Nov 2026', jam_presensi: '16:02 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Ketua & BPH') },
      { nama_anggota: 'Fikri Ramadhan', nim: '20240140105', division_name: 'Divisi Kominfo', tanggal: '23 Nov 2026', jam_presensi: '16:04 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Kominfo') },
      { nama_anggota: 'Ahmad Arsyad', nim: '20240140101', division_name: 'Divisi Kominfo', tanggal: '23 Nov 2026', jam_presensi: '16:00 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'IZIN', id_divisi: findDivId('Divisi Kominfo') },
      { nama_anggota: 'Dimas Prasetyo', nim: '20240140109', division_name: 'Divisi Kominfo', tanggal: '23 Nov 2026', jam_presensi: '-', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'ALPHA', id_divisi: findDivId('Divisi Kominfo') },
      { nama_anggota: 'Rania Dewi Wicaksono', nim: '20240140150', division_name: 'Divisi PSDM', tanggal: '23 Nov 2026', jam_presensi: '15:58 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi PSDM') },
      { nama_anggota: 'Farhan Maulana', nim: '20240140156', division_name: 'Divisi PSDM', tanggal: '23 Nov 2026', jam_presensi: '16:06 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi PSDM') },
      { nama_anggota: 'Nadia Safitri', nim: '20240140160', division_name: 'Divisi PSDM', tanggal: '23 Nov 2026', jam_presensi: '16:00 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'SAKIT', id_divisi: findDivId('Divisi PSDM') },
      { nama_anggota: 'Cindy Claudia', nim: '20240140192', division_name: 'Divisi Hubungan Masyarakat', tanggal: '23 Nov 2026', jam_presensi: '16:01 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Hubungan Masyarakat') },
      { nama_anggota: 'Ilham Pratama', nim: '20240140195', division_name: 'Divisi Hubungan Masyarakat', tanggal: '23 Nov 2026', jam_presensi: '16:05 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Hubungan Masyarakat') },
      { nama_anggota: 'Budi Santoso', nim: '20240140188', division_name: 'Divisi Hubungan Masyarakat', tanggal: '23 Nov 2026', jam_presensi: '16:12 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Hubungan Masyarakat') },
      { nama_anggota: 'Zahra Amelia', nim: '20240140205', division_name: 'Divisi Dana Usaha', tanggal: '23 Nov 2026', jam_presensi: '16:03 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Dana Usaha') },
      { nama_anggota: 'Kevin Sanjaya', nim: '20240140202', division_name: 'Divisi Dana Usaha', tanggal: '23 Nov 2026', jam_presensi: '16:00 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'IZIN', id_divisi: findDivId('Divisi Dana Usaha') },
      { nama_anggota: 'Bagas Firmansyah', nim: '20240140212', division_name: 'Divisi Minat & Bakat', tanggal: '23 Nov 2026', jam_presensi: '15:56 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Minat & Bakat') },
      { nama_anggota: 'Dinda Kirana', nim: '20240140218', division_name: 'Divisi Minat & Bakat', tanggal: '23 Nov 2026', jam_presensi: '16:07 WIB', agenda_kegiatan: 'Rapat Pleno BPH & Divisi', status_kehadiran: 'HADIR', id_divisi: findDivId('Divisi Minat & Bakat') }
    ]);
  }
}

module.exports = { seedInitialData };
