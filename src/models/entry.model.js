const { DataTypes } = require('sequelize');
const { sequelize } = require('../utils/db');
const User = require('./user.model'); // Impor model User

// Definisikan model untuk tabel 'entries'
const Entry = sequelize.define('Entry', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    // Foreign key untuk menghubungkan entri dengan user
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id',
        },
        allowNull: false,
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT, // Menggunakan TEXT untuk deskripsi panjang
        allowNull: false,
    },
    documentation: {
        type: DataTypes.TEXT,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    duration: {
        type: DataTypes.STRING,
    },
    supervisor: {
        type: DataTypes.STRING,
    },
    // Menyimpan array file sebagai string JSON
    files: {
        type: DataTypes.TEXT,
        get() {
            // Mengubah string JSON menjadi array saat mengambil data
            const rawValue = this.getDataValue('files');
            return rawValue ? JSON.parse(rawValue) : [];
        },
        set(value) {
            // Mengubah array menjadi string JSON saat menyimpan data
            this.setDataValue('files', JSON.stringify(value));
        }
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    tableName: 'entries',
    timestamps: false,
});

module.exports = Entry;
