// const express = require('express');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const authRoutes = require('./routes/auth');

// const doctorRoutes = require('./routes/doctorRoutes');
// const medicineRoutes = require('./routes/medicineRoutes');
// const patientRoutes = require('./routes/patientRoutes');

// const app = express();

// app.use(express.json());
// app.use(cookieParser());

// // CORS: allow credentials (cookies)
// app.use(cors({
//   origin: process.env.FRONTEND_URL || 'http://localhost:3000',
//   credentials: true
// }));

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/doctor', doctorRoutes);
// app.use('/api/medicines', medicineRoutes);
// app.use('/api/patients', patientRoutes);

// // simple health
// app.get('/', (req, res) => res.send({ ok: true }));

// module.exports = app;
