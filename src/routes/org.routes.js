const express = require('express');
const orgController = require('../controllers/org.controller');
const orgVal = require('../validations/org.validation');
const validate = require('../middlewares/validate.middleware');
const { verifyToken, requireAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(verifyToken);

// Divisi & Direktori Anggota
router.get('/divisi', orgController.getDivisi);
router.get('/users', orgController.getUsers);

// 1. Kegiatan / Event (CRUDS penuh)
router.get('/kegiatan', orgController.getKegiatan);
router.post('/kegiatan', requireAdmin, orgVal.createKegiatan, validate, orgController.createKegiatan);
router.put('/kegiatan/:id', requireAdmin, orgVal.idParam, validate, orgController.updateKegiatan);
router.delete('/kegiatan/:id', requireAdmin, orgVal.idParam, validate, orgController.deleteKegiatan);

// 2. Pengumuman (CRUDS penuh)
router.get('/pengumuman', orgController.getPengumuman);
router.post('/pengumuman', requireAdmin, orgVal.createPengumuman, validate, orgController.createPengumuman);
router.put('/pengumuman/:id', requireAdmin, orgVal.idParam, validate, orgController.updatePengumuman);
router.delete('/pengumuman/:id', requireAdmin, orgVal.idParam, validate, orgController.deletePengumuman);

// 3. Notulensi Rapat (CRUDS penuh)
router.get('/notulensi', orgController.getNotulensi);
router.post('/notulensi', requireAdmin, orgVal.createNotulensi, validate, orgController.createNotulensi);
router.put('/notulensi/:id', requireAdmin, orgVal.idParam, validate, orgController.updateNotulensi);
router.delete('/notulensi/:id', requireAdmin, orgVal.idParam, validate, orgController.deleteNotulensi);

// 4. Iuran Kas (CRUDS penuh)
router.get('/iuran-kas', orgController.getIuran);
router.post('/iuran-kas', requireAdmin, orgVal.createIuran, validate, orgController.createIuran);
router.put('/iuran-kas/:id', requireAdmin, orgVal.idParam, validate, orgController.updateIuran);
router.put('/iuran-kas/:id/lunas', requireAdmin, orgVal.idParam, validate, orgController.markIuranLunas);
router.delete('/iuran-kas/:id', requireAdmin, orgVal.idParam, validate, orgController.deleteIuran);

// 5. Perizinan Chat (CRUDS penuh)
router.get('/perizinan', orgController.getPerizinan);
router.post('/perizinan', orgVal.createPerizinan, validate, orgController.createPerizinan);
router.put('/perizinan/:id/status', requireAdmin, orgVal.idParam, validate, orgController.updatePerizinanStatus);
router.delete('/perizinan/:id', requireAdmin, orgVal.idParam, validate, orgController.deletePerizinan);

// 6. Presensi / Absensi (CRUDS penuh)
router.get('/presensi', orgController.getPresensi);
router.post('/presensi/checkin', orgVal.checkinPresensi, validate, orgController.checkinPresensi);
router.put('/presensi/:id', requireAdmin, orgVal.idParam, validate, orgController.updatePresensi);
router.delete('/presensi/:id', requireAdmin, orgVal.idParam, validate, orgController.deletePresensi);

module.exports = router;
