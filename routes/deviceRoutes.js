const express = require('express');
const router = express.Router();
const Device = require('../models/Device');

// GET all devices
router.get('/', async (req, res) => {
  try {
    const devices = await Device.find();
    res.json(devices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET online devices only
router.get('/online', async (req, res) => {
  try {
    const onlineDevices = await Device.find({ online: true });
    res.json(onlineDevices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
