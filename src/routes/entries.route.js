const express = require('express');
const router = express.Router();
const entriesController = require('../controllers/entries.controller');
const authMiddleware = require('../middleware/auth'); // Import middleware

// Route untuk membuat entri baru
router.post('/', authMiddleware, entriesController.createEntry);

// Route untuk mendapatkan semua entri
router.get('/', authMiddleware, entriesController.getEntries);

// Route untuk mendapatkan, mengupdate, atau menghapus entri berdasarkan ID
router.route('/:id')
    .get(authMiddleware, entriesController.getEntryById)
    .put(authMiddleware, entriesController.updateEntry)
    .delete(authMiddleware, entriesController.deleteEntry);

module.exports = router;
