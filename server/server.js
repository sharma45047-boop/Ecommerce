const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const db = require('./lib/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
// Using local JSON file DB via lib/db

app.get('/health', (req, res) => {
  res.json({ status: 'ok', db: db.health() });
});

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Serve React build (client/dist) as static files
const clientDist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDist));

// Also serve legacy static HTML from project root
const legacyRoot = path.join(__dirname, '..');
app.use(express.static(legacyRoot));

// SPA fallback (for non-API routes)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
