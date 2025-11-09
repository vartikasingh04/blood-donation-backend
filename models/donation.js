const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'Donor', required: true },
  date: { type: Date, default: Date.now },
  location: String,
  units: Number
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);
