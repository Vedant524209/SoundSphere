const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage() });

// --- External API Routes (Explore) ---
router.get('/explore', musicController.exploreMusic);
router.get('/albums/featured', musicController.getFeaturedAlbums);

// --- Internal Artist Routes (Library) ---
// Note: We use /api/music/ as the base for internal routes too
router.post('/upload', authMiddleware.authArtist, upload.single("music"), musicController.createMusic);
router.post('/album', authMiddleware.authArtist, upload.single("coverImage"), musicController.createAlbum);

// --- Content Refresh Routes ---
router.get('/community', musicController.getAllMusics);
router.get('/community-albums', musicController.getAllAlbums);
router.get('/albums/:albumId', musicController.getAlbumById);

module.exports = router;
