const playlistModel = require("../models/playlist.model");

const createPlaylist = async (req, res) => {
    try {
        const { name, description } = req.body;
        console.log("Creating playlist for user:", req.user.id);
        const playlist = await playlistModel.create({
            name,
            description,
            user: req.user.id
        });
        res.status(201).json(playlist);
    } catch (err) {
        console.error("Error creating playlist:", err);
        res.status(500).json({ error: "Failed to create playlist", details: err.message });
    }
};

const getUserPlaylists = async (req, res) => {
    try {
        const playlists = await playlistModel.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(playlists);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch playlists" });
    }
};

const getPlaylistById = async (req, res) => {
    try {
        const playlist = await playlistModel.findOne({ _id: req.params.id, user: req.user.id });
        if (!playlist) return res.status(404).json({ error: "Playlist not found" });
        res.status(200).json(playlist);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch playlist" });
    }
};

const addTrack = async (req, res) => {
    try {
        const { track } = req.body;
        // Check if track already in playlist to avoid duplicates if desired
        const exists = await playlistModel.findOne({ _id: req.params.id, user: req.user.id, "tracks.id": track.id });
        if (exists) return res.status(400).json({ error: "Track already in playlist" });

        const playlist = await playlistModel.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { $push: { tracks: track } },
            { new: true }
        );
        res.status(200).json(playlist);
    } catch (err) {
        res.status(500).json({ error: "Failed to add track" });
    }
};

const removeTrack = async (req, res) => {
    try {
        const { trackId } = req.body;
        const playlist = await playlistModel.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { $pull: { tracks: { id: trackId } } },
            { new: true }
        );
        res.status(200).json(playlist);
    } catch (err) {
        res.status(500).json({ error: "Failed to remove track" });
    }
};

const deletePlaylist = async (req, res) => {
    try {
        await playlistModel.findOneAndDelete({ _id: req.params.id, user: req.user.id });
        res.status(200).json({ message: "Playlist deleted" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete playlist" });
    }
};

module.exports = { createPlaylist, getUserPlaylists, getPlaylistById, addTrack, removeTrack, deletePlaylist };
