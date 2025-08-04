const mongoose = require('mongoose');
const Session = require('./models/Session');
require('dotenv').config();

const seedSessions = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  
  await Session.deleteMany();

  await Session.insertMany([
    {
      patientName: 'Amit Sharma',
      doctorName: 'Dr. Anjali Mehta',
      startTime: new Date(),
      status: 'active',
    },
    {
      patientName: 'Priya Desai',
      doctorName: 'Dr. Ramesh Iyer',
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      status: 'completed',
    },
    {
      patientName: 'Rahul Joshi',
      doctorName: 'Dr. Sara Khan',
      startTime: new Date(),
      status: 'active',
    },
  ]);

  console.log('Sessions seeded');
  process.exit();
};

seedSessions();
