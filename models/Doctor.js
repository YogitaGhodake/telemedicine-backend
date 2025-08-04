const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  avatarUrl: String,
  online: Boolean,
});

module.exports = mongoose.model('Doctor', doctorSchema);
