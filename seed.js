const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
require('dotenv').config();

const seedDoctors = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  
  await Doctor.deleteMany(); // optional: clear existing data

  await Doctor.insertMany([
    {
      name: 'Dr. Anjali Mehta',
      specialty: 'Cardiologist',
      avatarUrl: '/avatars/anjali.jpg',
      online: true,
    },
    {
      name: 'Dr. Ramesh Iyer',
      specialty: 'Dermatologist',
      avatarUrl: '/avatars/ramesh.jpg',
      online: false,
    },
    {
      name: 'Dr. Sara Khan',
      specialty: 'Pediatrician',
      avatarUrl: '/avatars/sara.jpg',
      online: true,
    },
  ]);

  console.log('Doctors seeded');
  process.exit();
};

seedDoctors();
