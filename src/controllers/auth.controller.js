// ... (Bagian import tetap sama)
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Fungsi untuk registrasi user baru
exports.register = async (req, res) => {
    try {
        // Ambil semua data dari body request sesuai form frontend
        const { nama_lengkap, nim, jurusan, instansi_kp, username, password } = req.body;

        // Validasi, cek apakah NIM sudah terdaftar
        let existingUser = await User.findOne({ where: { nim } });
        if (existingUser) {
            return res.status(400).json({ msg: 'NIM ini sudah terdaftar.' });
        }
        
        // Validasi, cek apakah username sudah terdaftar
        let existingUsername = await User.findOne({ where: { username } });
        if (existingUsername) {
            return res.status(400).json({ msg: 'Username ini sudah digunakan.' });
        }

        // Hashing password sebelum disimpan
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Buat dan simpan user baru dengan semua data dari form
        const newUser = await User.create({
            nama_lengkap,
            nim,
            jurusan,
            instansi_kp,
            username,
            password: hashedPassword,
        });

        // Buat payload JWT
        const payload = {
            user: {
                id: newUser.id,
                // Kita juga bisa tambahkan data lain ke token jika diperlukan
            },
        };

        // Buat JWT
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ msg: 'Registrasi berhasil!', token });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// ... (Fungsi login tidak berubah, karena hanya butuh username dan password)
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        let user = await User.findOne({ where: { username } });
        if (!user) {
            return res.status(400).json({ msg: 'Kredensial tidak valid' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Kredensial tidak valid' });
        }

        const payload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};