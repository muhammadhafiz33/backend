const Entry = require('../models/entry.model');

// @route   POST /api/entries
// @desc    Membuat entri jurnal baru
// @access  Private
exports.createEntry = async (req, res) => {
    try {
        const { date, title, description, documentation, category, duration, supervisor, files } = req.body;

        const newEntry = await Entry.create({
            userId: req.user.id, // Ambil user id dari token
            date,
            title,
            description,
            documentation,
            category,
            duration,
            supervisor,
            files: files || [],
        });

        res.status(201).json(newEntry);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   GET /api/entries
// @desc    Mendapatkan semua entri jurnal dari user yang login
// @access  Private
exports.getEntries = async (req, res) => {
    try {
        const entries = await Entry.findAll({
            where: { userId: req.user.id },
            order: [['date', 'DESC']], // Urutkan berdasarkan tanggal terbaru
        });
        res.json(entries);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   GET /api/entries/:id
// @desc    Mendapatkan satu entri jurnal berdasarkan ID
// @access  Private
exports.getEntryById = async (req, res) => {
    try {
        const entry = await Entry.findOne({
            where: { id: req.params.id, userId: req.user.id }, // Pastikan entri milik user
        });

        if (!entry) {
            return res.status(404).json({ msg: 'Entri tidak ditemukan' });
        }

        res.json(entry);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   PUT /api/entries/:id
// @desc    Memperbarui entri jurnal
// @access  Private
exports.updateEntry = async (req, res) => {
    try {
        const { date, title, description, documentation, category, duration, supervisor, files } = req.body;

        const entry = await Entry.findOne({
            where: { id: req.params.id, userId: req.user.id }, // Pastikan entri milik user
        });

        if (!entry) {
            return res.status(404).json({ msg: 'Entri tidak ditemukan' });
        }

        // Update entri
        entry.date = date;
        entry.title = title;
        entry.description = description;
        entry.documentation = documentation;
        entry.category = category;
        entry.duration = duration;
        entry.supervisor = supervisor;
        entry.files = files || [];

        await entry.save();
        res.json({ msg: 'Entri berhasil diperbarui', entry });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   DELETE /api/entries/:id
// @desc    Menghapus entri jurnal
// @access  Private
exports.deleteEntry = async (req, res) => {
    try {
        const entry = await Entry.findOne({
            where: { id: req.params.id, userId: req.user.id }, // Pastikan entri milik user
        });

        if (!entry) {
            return res.status(404).json({ msg: 'Entri tidak ditemukan' });
        }

        await entry.destroy();
        res.json({ msg: 'Entri berhasil dihapus' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
