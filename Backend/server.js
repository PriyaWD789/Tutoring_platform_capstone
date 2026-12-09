require('dotenv').config();
require('dns').setServers(['8.8.8.8', '1.1.1.1']);
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./src/config/db');
const routes = require('./src/routes/router');

const app = express();

app.use(cors({ origin: (process.env.CLIENT_URL || '*').replace(/\/$/, '') }));
app.use(express.json());
app.use('/notes-files', express.static(path.join(__dirname, 'notes')));

app.get('/', (req, res) => res.json({ status: 'ok' }));
app.use('/api', routes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`Server running on ${PORT}`)));