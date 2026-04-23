import { motion } from "framer-motion";
import { Play, Pause, Plus, Check, Loader2 } from "lucide-react";
import { usePlayer } from "../../context/PlayerContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../../api/client";

const MusicCard = ({ track, circle = false }) => {
    const { currentTrack, isPlaying, togglePlay, setCurrentTrack } = usePlayer();
    const navigate = useNavigate();
    const [showPicker, setShowPicker] = useState(false);
    const [playlists, setPlaylists] = useState([]);
    const [adding, setAdding] = useState(null);
    
    // Normalize data (support _id from MongoDB and id from Jamendo)
    const trackId = track._id || track.id;
    const isCurrent = currentTrack?.id === trackId || currentTrack?._id === trackId;

    const handlePlay = (e) => {
        e.stopPropagation();
        if (isCurrent) {
            togglePlay();
        } else {
            setCurrentTrack(track);
        }
    };

    const handleAddClick = async (e) => {
        e.stopPropagation();
        if (showPicker) return setShowPicker(false);
        
        setShowPicker(true);
        try {
            const res = await client.get("/playlists");
            setPlaylists(res.data);
        } catch (err) {
            console.error("Failed to load playlists", err);
        }
    };

    const confirmAddToPlaylist = async (e, playlistId) => {
        e.stopPropagation();
        setAdding(playlistId);
        try {
            await client.put(`/playlists/${playlistId}/add`, { track });
            setShowPicker(false);
        } catch (err) {
            alert(err.response?.data?.error || "Error adding track");
        } finally {
            setAdding(null);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            onClick={() => setCurrentTrack(track)}
            className="group relative bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-all duration-300 cursor-pointer shadow-md w-full"
        >
            <div className={`relative aspect-square mb-4 shadow-xl overflow-hidden ${circle ? 'rounded-full' : 'rounded-md'}`}>
                <img 
                    src={track.image || (track.coverImage ? track.coverImage : '/placeholder.png')} 
                    alt={track.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop"; }}
                />
                
                {/* Spotify-style Green Play Button on Hover */}
                {!circle && (
                    <>
                        <div className="absolute right-2 bottom-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                            <button 
                                onClick={handlePlay}
                                className="bg-spotify-green text-black p-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform"
                            >
                                {isCurrent && isPlaying ? (
                                    <Pause fill="black" size={20} />
                                ) : (
                                    <Play fill="black" size={20} className="ml-0.5" />
                                )}
                            </button>
                        </div>
                        
                        <div className="absolute left-2 top-2 -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                            <button 
                                onClick={handleAddClick}
                                className="bg-black/60 backdrop-blur-md text-white p-2 rounded-full hover:bg-black transition-colors border border-white/10"
                                title="Add to Playlist"
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                    </>
                )}

                {/* Playlist Picker Overlay */}
                {showPicker && (
                    <div className="absolute inset-0 bg-black/90 z-30 flex flex-col p-3 overflow-y-auto spotify-scroll animate-fade-in rounded-lg">
                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                            <span className="text-[11px] uppercase font-bold text-zinc-400">Add to Playlist</span>
                            <button onClick={(e) => { e.stopPropagation(); setShowPicker(false); }} className="text-zinc-500 hover:text-white">
                                <Plus className="rotate-45" size={16} />
                            </button>
                        </div>
                        {playlists.length > 0 ? (
                            <div className="space-y-1">
                                {playlists.map(p => (
                                    <button 
                                        key={p._id}
                                        onClick={(e) => confirmAddToPlaylist(e, p._id)}
                                        disabled={adding === p._id}
                                        className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-white/10 transition flex items-center justify-between group/item"
                                    >
                                        <span className="truncate">{p.name}</span>
                                        {adding === p._id ? <Loader2 size={14} className="animate-spin text-spotify-green" /> : <Plus size={14} className="opacity-0 group-hover/item:opacity-100 text-zinc-500" />}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                                <p className="text-xs text-zinc-500 mb-3">No playlists found</p>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); navigate("/playlists"); }} 
                                    className="text-[10px] bg-white text-black px-3 py-1 rounded-full font-bold"
                                >
                                    Create One
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className={`px-1 ${circle ? 'text-center' : ''}`}>
                <h3 className={`font-bold truncate text-[15px] mb-1 ${isCurrent ? "text-spotify-green" : "text-white"}`}>
                    {track.title}
                </h3>
                <p className="text-zinc-400 text-sm truncate font-medium">
                    {circle ? "Artist" : (track.artist || "Unknown Artist")}
                </p>
            </div>
        </motion.div>
    );
};

export default MusicCard;