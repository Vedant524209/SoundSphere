import { createContext, useContext, useState, useRef, useEffect } from "react";

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.5);
    
    const audioRef = useRef(null);

    // Auto-play when track changes
    useEffect(() => {
        if (currentTrack && audioRef.current) {
            audioRef.current.src = currentTrack.url || currentTrack.uri;
            audioRef.current.play();
            setIsPlaying(true);
        }
    }, [currentTrack]);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setProgress(audioRef.current.currentTime);
            setDuration(audioRef.current.duration || 0);
        }
    };

    const seek = (time) => {
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setProgress(time);
        }
    };

    const changeVolume = (val) => {
        setVolume(val);
        if (audioRef.current) {
            audioRef.current.volume = val;
        }
    };

    return (
        <PlayerContext.Provider value={{ 
            currentTrack, setCurrentTrack, 
            isPlaying, togglePlay, 
            progress, duration, seek,
            volume, changeVolume,
            audioRef 
        }}>
            {children}
            <audio 
                ref={audioRef} 
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
            />
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => useContext(PlayerContext);