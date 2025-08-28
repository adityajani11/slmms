require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
// other routes to be created: users, mcq, paper, upload

const app = express();
connectDB();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// routes
app.use('/api/v1', authRoutes);
app.use('/api/v1', require('./routes/mcqs'));
app.use('/api/v1', require('./routes/papers'));
app.use('/api/v1', require('./routes/upload'));
app.use('/api/v1', require('./routes/users'));
app.use('/api/v1', require('./routes/subject'));
app.use('/api/v1', require('./routes/standard'));

// basic health
app.get('/api/v1/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));
