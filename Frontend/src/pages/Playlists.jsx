import { useEffect, useState } from "react";
import client from "../api/client";
import { Link } from "react-router-dom";
import { Plus, ListMusic, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const Playlists = () => {
    const [playlists, setPlaylists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isCreating, setIsCreating] = useState(false);
    const [newName, setNewName] = useState("");

    const fetchPlaylists = async () => {
        setLoading(true);
        try {
            const res = await client.get("/playlists");
            setPlaylists(res.data);
        } catch (err) {
            console.error("error fetching playlists", err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newName.trim()) return;
        try {
            await client.post("/playlists", { name: newName });
            setNewName("");
            setIsCreating(false);
            fetchPlaylists();
        } catch (err) {
            console.error("error creating playlist", err);
        }
    };

    useEffect(() => {
        fetchPlaylists();
    }, []);

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-b from-[#1e1e1e] to-[#121212] p-8 pb-40">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-black text-white">Your Playlists</h1>
                <button 
                    onClick={() => setIsCreating(true)}
                    className="bg-white text-black px-6 py-2 rounded-full font-bold hover:scale-105 transition flex items-center gap-2"
                >
                    <Plus size={20} /> Create New
                </button>
            </div>

            {isCreating && (
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass p-6 rounded-xl mb-8"
                >
                    <form onSubmit={handleCreate} className="flex flex-col sm:flex-row gap-4 items-end">
                        <div className="flex-1 w-full">
                            <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Playlist Name</label>
                            <input 
                                type="text" 
                                autoFocus
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="bg-zinc-800 w-full p-3 rounded-md outline-none focus:ring-2 focus:ring-spotify-green text-white"
                                placeholder="My Awesome Playlist"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button type="button" onClick={() => setIsCreating(false)} className="px-6 py-3 text-zinc-400 hover:text-white transition">Cancel</button>
                            <button type="submit" className="bg-spotify-green text-black px-6 py-3 rounded-md font-bold">Save</button>
                        </div>
                    </form>
                </motion.div>
            )}

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="animate-spin text-spotify-green" size={40} />
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {playlists.map((playlist) => (
                        <Link 
                            to={`/playlist/${playlist._id}`}
                            key={playlist._id}
                            className="group bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-all duration-300"
                        >
                            <div className="aspect-square mb-4 shadow-xl rounded-md overflow-hidden bg-zinc-800 flex items-center justify-center">
                                {playlist.coverImage && !playlist.coverImage.includes('unsplash') ? (
                                    <img src={playlist.coverImage} className="w-full h-full object-cover" />
                                ) : (
                                    <ListMusic size={48} className="text-zinc-600" />
                                )}
                            </div>
                            <h3 className="font-bold truncate text-white mb-1 font-inter">{playlist.name}</h3>
                            <p className="text-zinc-400 text-sm font-medium">{playlist.tracks.length} songs</p>
                        </Link>
                    ))}
                    
                    {playlists.length === 0 && !isCreating && (
                        <div className="col-span-full py-20 text-center glass rounded-2xl">
                             <ListMusic size={60} className="mx-auto text-zinc-700 mb-4" />
                             <p className="text-zinc-500 text-xl">You haven't created any playlists yet.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Playlists;
