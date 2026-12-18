const express = require('express');
const authController = require('../controllers/auth.controller');
const authVal = require('../validations/auth.validation');
const validate = require('../middlewares/validate.middleware');
const { verifyToken } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/register', authVal.register, validate, authController.register);
router.post('/login', authVal.login, validate, authController.login);
router.post('/refresh', authVal.refresh, validate, authController.refresh);
router.get('/me', verifyToken, authController.me);

module.exports = router;
