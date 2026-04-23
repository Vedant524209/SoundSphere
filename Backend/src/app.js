const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const externalMusicRoutes = require('./routes/musicRoutes');
const playlistRoutes = require('./routes/playlistRoutes');

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authRoutes);

app.use('/api/music', externalMusicRoutes); 
app.use('/api/playlists', playlistRoutes);



module.exports = app;