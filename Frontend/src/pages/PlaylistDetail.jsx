import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import client from "../api/client";
import MusicCard from "../components/ui/MusicCard";
import { Loader2, ChevronLeft, Trash2, ListMusic, Play } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const PlaylistDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { setCurrentTrack } = usePlayer();
    const [playlist, setPlaylist] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDetail = async () => {
        try {
            const res = await client.get(`/playlists/${id}`);
            setPlaylist(res.data);
        } catch (err) {
            console.error(err);
            navigate("/playlists");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Delete this playlist?")) return;
        try {
            await client.delete(`/playlists/${id}`);
            navigate("/playlists");
        } catch (err) {
            console.error(err);
        }
    };

    const handlePlayAll = () => {
        if (playlist?.tracks?.length > 0) {
            setCurrentTrack(playlist.tracks[0]);
        }
    };

    useEffect(() => {
        fetchDetail();
    }, [id]);

    if (loading) return (
        <div className="flex-1 min-h-screen flex items-center justify-center bg-black">
            <Loader2 className="animate-spin text-spotify-green" size={40} />
        </div>
    );

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-b from-[#1e1e1e] to-[#121212] flex flex-col pt-4">
            {/* Header Section */}
            <div className="px-8 pt-6 pb-8 flex flex-col md:flex-row items-end gap-6 bg-gradient-to-b from-zinc-800/40 to-transparent">
                <div className="w-52 h-52 shadow-2xl rounded-lg overflow-hidden bg-zinc-800 flex items-center justify-center flex-shrink-0">
                    {playlist.coverImage && !playlist.coverImage.includes('unsplash') ? (
                        <img src={playlist.coverImage} className="w-full h-full object-cover" />
                    ) : (
                        <ListMusic size={80} className="text-zinc-600" />
                    )}
                </div>
                
                <div className="flex-1">
                    <p className="text-xs uppercase font-bold text-white mb-2">Playlist</p>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 font-inter leading-none">{playlist.name}</h1>
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                        <span className="hover:underline cursor-pointer">Your Account</span>
                        <span className="text-zinc-400">•</span>
                        <span className="text-zinc-300">{playlist.tracks.length} songs</span>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="px-8 py-6 flex items-center gap-8">
                <button 
                    onClick={handlePlayAll}
                    disabled={playlist.tracks.length === 0}
                    className="bg-spotify-green text-black p-4 rounded-full shadow-lg hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100"
                >
                    <Play fill="black" size={28} />
                </button>
                
                <button 
                    onClick={handleDelete}
                    className="p-2 text-zinc-400 hover:text-white transition rounded-full hover:bg-white/5"
                    title="Delete Playlist"
                >
                    <Trash2 size={28} />
                </button>

                <button 
                    onClick={() => navigate("/playlists")}
                    className="ml-auto flex items-center gap-2 text-zinc-400 hover:text-white transition font-bold"
                >
                    <ChevronLeft size={20} /> Back to Playlists
                </button>
            </div>

            {/* Track Grid */}
            <div className="px-8 pb-40">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {playlist.tracks.map((track) => (
                        <MusicCard key={track.id} track={track} />
                    ))}
                </div>
                
                {playlist.tracks.length === 0 && (
                    <div className="py-20 text-center">
                        <p className="text-zinc-500 text-xl font-medium">This playlist is empty. Add songs from your home feed!</p>
                        <Link to="/" className="mt-4 inline-block text-spotify-green font-bold text-lg hover:underline">
                            Explore Music
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlaylistDetail;
