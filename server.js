require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const donorsRouter = require('./routes/donors');
const donationsRouter = require('./routes/donations');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/donors', donorsRouter);
app.use('/api/donations', donationsRouter);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/blood-donation';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
