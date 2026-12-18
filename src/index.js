const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');
const { seedInitialData } = require('./utils/seed');
const authRoutes = require('./routes/auth.routes');
const orgRoutes = require('./routes/org.routes');
const v1Routes = require('./routes/v1');

const app = express();
app.use(cors());
app.use(express.json());

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ success: false, message: 'Format JSON tidak valid' });
  }
  next(err);
});

app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({
      status: 'UP',
      database: 'PostgreSQL Connected (sinergi_db)',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(503).json({
      status: 'DOWN',
      message: err.message
    });
  }
});

app.use('/api/v1', v1Routes);
app.use('/api/auth', authRoutes);
app.use('/api', orgRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`
  });
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Terjadi kesalahan internal server'
  });
});

const PORT = Number(process.env.PORT || 3000);

async function bootstrap() {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connected -> sinergi_db');
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');
    await seedInitialData();
    console.log('Initial SINERGI data verified/seeded');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`SINERGI Backend running on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start SINERGI backend:', err);
    process.exit(1);
  }
}

bootstrap();
