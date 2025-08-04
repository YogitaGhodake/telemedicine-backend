const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  deviceId: String,
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  online: Boolean,
});

deviceSchema.index({ location: '2dsphere' }); // for geospatial queries

module.exports = mongoose.model('Device', deviceSchema);
