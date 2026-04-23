import { useEffect, useState, useCallback } from "react";
import client from "../api/client";
import MusicCard from "../components/ui/MusicCard";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

/**
 * Spotify Row Section
 */
const Row = ({ title, items, loading, circle = false }) => {
    if (!loading && (!items || items.length === 0)) return null;

    return (
        <div className="mb-12 px-8">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-extrabold hover:underline cursor-pointer">{title}</h2>
                <button className="text-zinc-400 font-bold text-sm hover:underline">Show all</button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {loading ? (
                    Array(6).fill(0).map((_, i) => (
                        <div key={i} className="aspect-square bg-[#181818] rounded-lg animate-pulse" />
                    ))
                ) : (
                    items.map((item) => (
                        <MusicCard 
                            key={item.id} 
                            track={item} 
                            circle={circle} 
                        />
                    ))
                )}
            </div>
        </div>
    );
};

const Home = ({ searchQuery }) => {
    const [communityTracks, setCommunityTracks] = useState([]);
    const [trendingTracks, setTrendingTracks] = useState([]);
    const [featuredAlbums, setFeaturedAlbums] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [commRes, trendRes, albumRes] = await Promise.all([
                client.get("/music/community"),
                client.get("/music/explore?q=popular"),
                client.get("/music/community-albums")
            ]);
            setCommunityTracks(commRes.data || []);
            setTrendingTracks(trendRes.data || []);
            setFeaturedAlbums(albumRes.data || []);
        } catch (err) {
            console.error("Home feed error", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchSearch = async (q) => {
        setLoading(true);
        try {
            const res = await client.get(`/music/explore?q=${q}`);
            setSearchResults(res.data || []);
        } catch (err) {
            console.error("Search error", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!searchQuery) {
            fetchData();
        } else {
            fetchSearch(searchQuery);
        }
    }, [searchQuery]);

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-b from-[#1e1e1e] to-[#121212] overflow-y-auto pt-6 pb-40">
            <div className="animate-fade-in">
                {searchQuery ? (
                    <Row title={`Search results for "${searchQuery}"`} items={searchResults} loading={loading} />
                ) : (
                    <>
                        <Row title="Trending songs" items={trendingTracks} loading={loading} />
                        <Row title="New Releases (Community)" items={communityTracks} loading={loading} />
                        <Row title="Featured Albums" items={featuredAlbums} loading={loading} />
                        
                        {/* Circular Artist section derived from trending data */}
                        <Row 
                            title="Popular Artists" 
                            items={trendingTracks.slice(0,6).map(t => ({...t, title: t.artist, image: t.image}))} 
                            loading={loading} 
                            circle={true} 
                        />
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;