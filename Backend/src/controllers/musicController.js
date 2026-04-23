const axios = require('axios');
const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");

const JAMENDO_CLIENT_ID = "56d30c11"; // Standard test key

/**
 * Explore music from Jamendo API (Full Tracks)
 * Provides reliable, full-length songs with square images.
 */
const exploreMusic = async (req, res) => {
    const searchTerm = req.query.q || "popular";
    try {
        // Parallel search: Local Database + External API
        const [jamendoRes, localResults] = await Promise.all([
            axios.get(
                `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=20&search=${searchTerm}&order=popularity_week`
            ).catch(() => ({ data: { results: [] } })), // Graceful Jamendo fail
            musicModel.find({ 
                title: { $regex: searchTerm, $options: 'i' } 
            }).populate("artist", "username").limit(10)
        ]);

        const externalSongs = (jamendoRes.data.results || []).map((song) => ({
            id: song.id,
            title: song.name,
            artist: song.artist_name,
            url: song.audio,
            image: song.image,
            source: 'jamendo'
        }));

        const localSongs = localResults.map(m => ({
            id: m._id,
            title: m.title,
            artist: m.artist?.username || "SoundSphere Artist",
            url: m.uri,
            image: "", // Local tracks placeholder
            source: 'local'
        }));

        // Combine: Community tracks first, then external
        res.status(200).json([...localSongs, ...externalSongs]);
    } catch (err) {
        console.error("Search unified error:", err);
        res.status(500).json({ error: "Failed to fetch songs" });
    }
};

/**
 * Get Featured Albums from Jamendo
 */
const getFeaturedAlbums = async (req, res) => {
    try {
        const response = await axios.get(
            `https://api.jamendo.com/v3.0/albums/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=10&order=popularity_week`
        );
        const albums = (response.data.results || []).map(album => ({
            id: album.id,
            title: album.name,
            artist: album.artist_name,
            image: album.image,
            source: 'jamendo_album'
        }));
        res.status(200).json(albums);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch albums" });
    }
};

/**
 * Internal Music: Upload by Artist
 */
async function createMusic(req, res) {
    const { title } = req.body;
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });

    try {
        const result = await uploadFile(file.buffer.toString('base64'));
        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id,
        });
        res.status(201).json({ message: "Music created successfully", music });
    } catch (err) {
        res.status(500).json({ message: "Upload failed" });
    }
}

/**
 * Internal Albums: Create by Artist
 */
async function createAlbum(req, res) {
    const { title, description, musics } = req.body;
    let coverImage = "";

    try {
        if (req.file) {
            const result = await uploadFile(req.file.buffer.toString('base64'));
            coverImage = result.url;
        }

        const album = await albumModel.create({
            title,
            description,
            artist: req.user.id,
            musics: musics || [],
            coverImage
        });
        res.status(201).json({ message: "Album created successfully", album });
    } catch (err) {
        res.status(500).json({ message: "Album creation failed" });
    }
}

/**
 * Unified Fetches for Home Page
 */
async function getAllMusics(req, res) {
    const musics = await musicModel.find().populate("artist", "username").sort({ createdAt: -1 });
    const mapped = musics.map(m => ({
        id: m._id,
        title: m.title,
        artist: m.artist?.username || "SoundSphere Artist",
        url: m.uri,
        image: "", // Local songs fallback
        source: 'local'
    }));
    res.status(200).json(mapped);
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().populate("artist", "username").sort({ createdAt: -1 });
    const mapped = albums.map(a => ({
        id: a._id,
        title: a.title,
        artist: a.artist?.username || "SoundSphere Artist",
        image: a.coverImage,
        source: 'local_album'
    }));
    res.status(200).json(mapped);
}

async function getAlbumById(req, res) {
    try {
        const album = await albumModel.findById(req.params.albumId)
            .populate("artist", "username")
            .populate("musics");

        if (!album) return res.status(404).json({ error: "Album not found" });

        // Map internal tracks to unified format if needed, 
        // or just return the album with tracks.
        // Frontend expect album.tracks to be a MusicCard compatible list.
        const mappedTracks = (album.musics || []).map(m => ({
            id: m._id,
            title: m.title,
            artist: album.artist?.username || "SoundSphere Artist",
            url: m.uri,
            image: album.coverImage,
            source: 'local'
        }));

        res.status(200).json({
            ...album._doc,
            tracks: mappedTracks
        });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch album" });
    }
}

module.exports = { 
    exploreMusic, 
    getFeaturedAlbums, 
    createMusic, 
    createAlbum, 
    getAllMusics, 
    getAllAlbums,
    getAlbumById
};
