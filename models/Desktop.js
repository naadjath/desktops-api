const db = require('../config/database');

exports.getAll = callback => {
  db.query('SELECT * FROM desktops', callback);
};

exports.create = (name, os, cpu, callback) => {
  db.query(
    'INSERT INTO desktops (name, os, cpu) VALUES (?, ?, ?)',
    [name, os, cpu],
    callback
  );
};
