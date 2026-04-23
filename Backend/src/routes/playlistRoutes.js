const express = require('express');
const router = express.Router();
const playlistController = require('../controllers/playlistController');
const authMiddleware = require('../middlewares/auth.middleware');

router.use(authMiddleware.authUser);

router.post('/', playlistController.createPlaylist);
router.get('/', playlistController.getUserPlaylists);
router.get('/:id', playlistController.getPlaylistById);
router.put('/:id/add', playlistController.addTrack);
router.put('/:id/remove', playlistController.removeTrack);
router.delete('/:id', playlistController.deletePlaylist);

module.exports = router;
