const {DataTypes} = require ('sequelize');
const sequelize = require ('../config/database');
const bcrypt = require('bcrypt');

const User = sequelize.define('User', {
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
});


// ========== HOOK : HASHER LE PASSWORD AVANT CRÉATION ==========
User.beforeCreate(async (user) => {
  if (user.password) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
  }
});

// ========== HOOK : HASHER LE PASSWORD AVANT MISE À JOUR ==========
User.beforeUpdate(async (user) => {
  if (user.changed('password')) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
  }
});

// ========== MÉTHODE D'INSTANCE : COMPARER LES PASSWORDS ==========
User.prototype.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};






module.exports = User;