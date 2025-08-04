const mongoose = require('mongoose');
const Device = require('./models/Device');
require('dotenv').config();

const seedDevices = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await Device.deleteMany();

  await Device.insertMany([
    {
      deviceId: 'PHR-001',
      location: { coordinates: [72.8777, 19.0760] }, // Mumbai
      online: true,
    },
    {
      deviceId: 'PHR-002',
      location: { coordinates: [77.1025, 28.7041] }, // Delhi
      online: false,
    },
    {
      deviceId: 'PHR-003',
      location: { coordinates: [88.3639, 22.5726] }, // Kolkata
      online: true,
    },
  ]);

  console.log('✅ Devices seeded');
  process.exit();
};

seedDevices();
