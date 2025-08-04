const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./db');
const doctorRoutes = require('./routes/doctorRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const deviceRoutes = require('./routes/deviceRoutes');


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/doctors', doctorRoutes);
app.use('/sessions', sessionRoutes);
app.use('/devices', deviceRoutes);



// Connect to MongoDB
connectDB();

app.get('/', (req, res) => {
  res.send('Telemedicine Backend is running');
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
