const express = require('express');
const router = express.Router();

const authRoutes = require('../auth.routes');
const orgRoutes = require('../org.routes');

router.use('/auth', authRoutes);
router.use('/', orgRoutes);

module.exports = router;
