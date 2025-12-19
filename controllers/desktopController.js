// controllers/desktopController.js
const Desktop = require('../models/Desktop');

exports.getDesktops = async (req, res) => {
  try {
    const desktops = await Desktop.findAll();
    res.json(desktops);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createDesktop = async (req, res) => {
  try {
    const { name, os, cpu } = req.body;
    const desktop = await Desktop.create({ name, os, cpu });
    res.status(201).json(desktop);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

