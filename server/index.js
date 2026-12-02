require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const uri = () => {
  const u = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!u) { console.error('MONGO_URI is not set. Create server/.env (see server/.env.example).'); process.exit(1); }
  return u;
};

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', require('./routes/api'));

// Serve the built React app in production
const dist = path.join(__dirname, '../client/dist');
app.use(express.static(dist));
app.get('*', (req, res, next) => (req.path.startsWith('/api') ? next() : res.sendFile(path.join(dist, 'index.html'), (e) => e && next())));

const PORT = process.env.PORT || 5000;
mongoose
  .connect(uri())
  .then(() => app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`)))
  .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
