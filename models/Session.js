const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  patientName: String,
  doctorName: String,
  startTime: Date,
  status: {
    type: String,
    enum: ['active', 'completed'],
    default: 'active',
  },
});

module.exports = mongoose.model('Session', sessionSchema);
