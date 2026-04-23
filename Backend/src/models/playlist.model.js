const mongoose = require('mongoose');

const playlistSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: String,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    tracks: [{
        id: String,
        title: String,
        artist: String,
        url: String,
        image: String,
        source: { type: String, enum: ['local', 'jamendo'] }
    }],
    coverImage: {
        type: String,
        default: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop"
    }
}, { timestamps: true });

const playlistModel = mongoose.model("playlist", playlistSchema);
module.exports = playlistModel;
