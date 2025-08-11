const { DataTypes } = require('sequelize');
const { sequelize } = require('../utils/db');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    // Sesuai dengan "Nama Lengkap" di form
    nama_lengkap: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    // Sesuai dengan "NIM" di form
    nim: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // NIM biasanya unik untuk setiap mahasiswa
    },
    // Sesuai dengan "Jurusan" di form
    jurusan: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    // Sesuai dengan "Instansi KP" di form
    instansi_kp: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    // Sesuai dengan "Username" di form
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    // Sesuai dengan "Password" di form
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    tableName: 'users',
    timestamps: false,
});

module.exports = User;