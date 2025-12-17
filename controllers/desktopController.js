const Desktop = require('../models/Desktop');

exports.getDesktops = async (req, res) => {
  const desktops = await Desktop.findAll();
  res.json(desktops);
};

exports.createDesktop = async (req, res) => {
  const { name, os, cpu } = req.body;
  const desktop = await Desktop.create({ name, os, cpu });
  res.status(201).json(desktop);
};

