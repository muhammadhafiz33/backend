const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); 
const { connectDB, sequelize } = require('./src/utils/db');
const User = require('./src/models/user.model');
const Entry = require('./src/models/entry.model');

// Perbaikan jalur impor
const authRoutes = require('./src/routes/auth.routes');
const entriesRoutes = require('./src/routes/entries.routes');

dotenv.config();
connectDB();

const app = express();

sequelize.sync({ alter: true }).then(() => {
    console.log('Tabel database berhasil disinkronkan.');
}).catch(err => console.log(err));

app.use(cors());
app.use(express.json());

// Rute untuk otentikasi dan entri
app.use('/api/auth', authRoutes);
app.use('/api/entries', entriesRoutes); 

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
