import { useState, useEffect } from "react";
import client from "../api/client";
import { Upload, Plus, Music, Disc, ListMusic, Trash2, CheckCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ArtistDashboard = () => {
    const [view, setView] = useState("songs"); // 'songs' or 'albums'
    const [tracks, setTracks] = useState([]);
    const [albums, setAlbums] = useState([]);
    
    // Form States
    const [songForm, setSongForm] = useState({ title: "", file: null });
    const [albumForm, setAlbumForm] = useState({ title: "", description: "", cover: null, selectedTracks: [] });
    
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [musicRes, albumRes] = await Promise.all([
                client.get("/music"),
                client.get("/music/albums")
            ]);
            setTracks(musicRes.data.musics || musicRes.data || []);
            setAlbums(albumRes.data.albums || albumRes.data || []);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSongUpload = async (e) => {
        e.preventDefault();
        if (!songForm.title || !songForm.file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("title", songForm.title);
        formData.append("music", songForm.file);

        try {
            await client.post("/music/upload", formData);
            setSongForm({ title: "", file: null });
            setIsSuccess(true);
            setMessage("Song uploaded successfully!");
            fetchData();
        } catch (err) {
            setIsSuccess(false);
            setMessage("Upload failed.");
        } finally {
            setUploading(false);
        }
    };

    const handleAlbumCreate = async (e) => {
        e.preventDefault();
        if (!albumForm.title || !albumForm.cover) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("title", albumForm.title);
        formData.append("description", albumForm.description);
        formData.append("coverImage", albumForm.cover); // This triggers the backend cover upload
        albumForm.selectedTracks.forEach(id => formData.append("musics", id));

        try {
            await client.post("/music/album", formData);
            setAlbumForm({ title: "", description: "", cover: null, selectedTracks: [] });
            setIsSuccess(true);
            setMessage("Album created successfully!");
            fetchData();
        } catch (err) {
            setIsSuccess(false);
            setMessage("Failed to create album.");
        } finally {
            setUploading(false);
        }
    };

    const toggleTrackSelect = (id) => {
        setAlbumForm(prev => ({
            ...prev,
            selectedTracks: prev.selectedTracks.includes(id) 
                ? prev.selectedTracks.filter(t => t !== id)
                : [...prev.selectedTracks, id]
        }));
    };

    return (
        <div className="p-8 max-w-7xl mx-auto pb-40">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-5xl font-black mb-4">Artist Studio</h1>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setView("songs")}
                            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition ${view === 'songs' ? 'bg-white text-black' : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'}`}
                        >
                            <Music size={18} /> Songs
                        </button>
                        <button 
                            onClick={() => setView("albums")}
                            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition ${view === 'albums' ? 'bg-white text-black' : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'}`}
                        >
                            <Disc size={18} /> Albums
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Form Section */}
                <div className="lg:col-span-1">
                    <div className="bg-[#181818] p-8 rounded-2xl border border-white/5 shadow-2xl sticky top-24">
                        {view === "songs" ? (
                            <form onSubmit={handleSongUpload} className="space-y-6">
                                <h2 className="text-2xl font-bold flex items-center gap-3">
                                    <Upload className="text-spotify-green" /> Release Single
                                </h2>
                                <input 
                                    type="text" 
                                    placeholder="Song Title" 
                                    className="w-full bg-[#3e3e3e] border-none p-4 rounded-lg focus:ring-2 ring-spotify-green outline-none"
                                    value={songForm.title}
                                    onChange={e => setSongForm({...songForm, title: e.target.value})}
                                />
                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-spotify-green transition bg-white/5">
                                    <Plus className="mb-2 text-zinc-500" />
                                    <span className="text-sm text-zinc-400">{songForm.file ? songForm.file.name : "Select Audio File"}</span>
                                    <input type="file" className="hidden" accept="audio/*" onChange={e => setSongForm({...songForm, file: e.target.files[0]})} />
                                </label>
                                <button disabled={uploading} className="w-full bg-spotify-green text-black font-black py-4 rounded-full hover:scale-105 transition disabled:opacity-50">
                                    {uploading ? "Publishing..." : "Publish Song"}
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleAlbumCreate} className="space-y-6">
                                <h2 className="text-2xl font-bold flex items-center gap-3">
                                    <Disc className="text-spotify-green" /> Create Album
                                </h2>
                                <input 
                                    type="text" 
                                    placeholder="Album Title" 
                                    className="w-full bg-[#3e3e3e] border-none p-4 rounded-lg outline-none"
                                    value={albumForm.title}
                                    onChange={e => setAlbumForm({...albumForm, title: e.target.value})}
                                />
                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-spotify-green transition bg-white/5">
                                    <Plus className="mb-2 text-zinc-500" />
                                    <span className="text-sm text-zinc-400">{albumForm.cover ? albumForm.cover.name : "Upload Album Cover"}</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={e => setAlbumForm({...albumForm, cover: e.target.files[0]})} />
                                </label>
                                
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-zinc-500 uppercase">Select Tracks</label>
                                    <div className="max-h-40 overflow-y-auto space-y-1 spotify-scroll pr-2">
                                        {tracks.map(track => (
                                            <div 
                                                key={track.id} 
                                                onClick={() => toggleTrackSelect(track.id)}
                                                className={`p-3 rounded-lg flex items-center justify-between cursor-pointer transition ${albumForm.selectedTracks.includes(track.id) ? 'bg-spotify-green/20 border border-spotify-green/50' : 'bg-white/5 border border-transparent'}`}
                                            >
                                                <span className="text-sm truncate">{track.title}</span>
                                                {albumForm.selectedTracks.includes(track.id) && <CheckCircle size={16} className="text-spotify-green" />}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button disabled={uploading} className="w-full bg-white text-black font-black py-4 rounded-full hover:scale-105 transition disabled:opacity-50">
                                    {uploading ? "Creating..." : "Create Album"}
                                </button>
                            </form>
                        )}

                        <AnimatePresence>
                            {message && (
                                <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className={`mt-6 p-4 rounded-xl flex items-center gap-3 font-bold ${isSuccess ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {isSuccess ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                                    {message}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Catalog Section */}
                <div className="lg:col-span-2 space-y-8">
                     <div className="bg-[#121212] rounded-2xl overflow-hidden border border-white/5">
                        <div className="p-6 border-b border-white/5 bg-white/5">
                            <h2 className="text-xl font-bold">{view === "songs" ? "Your Tracks" : "Your Albums"}</h2>
                        </div>
                        <div className="divide-y divide-white/5">
                            {view === "songs" ? (
                                tracks.map(track => (
                                    <div key={track.id} className="p-4 flex items-center justify-between group hover:bg-white/5 transition">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center">
                                                <Music size={24} className="text-zinc-500" />
                                            </div>
                                            <div>
                                                <p className="font-bold">{track.title}</p>
                                                <p className="text-sm text-zinc-500 capitalize">{track.source || 'Local File'}</p>
                                            </div>
                                        </div>
                                        <button className="text-zinc-500 hover:text-red-500 transition px-4"><Trash2 size={20} /></button>
                                    </div>
                                ))
                            ) : (
                                albums.map(album => (
                                    <div key={album.id} className="p-4 flex items-center justify-between group hover:bg-white/5 transition">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-[#282828] rounded overflow-hidden">
                                                {album.image ? <img src={album.image} className="w-full h-full object-cover" /> : <Disc size={24} />}
                                            </div>
                                            <div>
                                                <p className="font-bold">{album.title}</p>
                                                <p className="text-sm text-zinc-500">Album • {album.musicsCount || 0} tracks</p>
                                            </div>
                                        </div>
                                        <button className="text-zinc-500 hover:text-red-500 transition px-4"><Trash2 size={20} /></button>
                                    </div>
                                ))
                            )}
                            {((view === 'songs' && tracks.length === 0) || (view === 'albums' && albums.length === 0)) && (
                                <div className="p-20 text-center text-zinc-500 italic">No content found. Start creating!</div>
                            )}
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default ArtistDashboard;