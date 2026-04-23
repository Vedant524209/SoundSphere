import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize2, Repeat, Shuffle, X } from "lucide-react";
import usePlayer from "../../hooks/usePlayer";
import { useState, useEffect } from "react";

const MusicPlayer = () => {
  const { currentTrack, setCurrentTrack, isPlaying, togglePlay, progress, duration, seek, volume, changeVolume } = usePlayer();
  
  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 w-full bg-black border-t border-white/5 px-4 py-3 h-24 z-[100] flex items-center justify-between shadow-2xl">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <div className="w-14 h-14 bg-zinc-800 rounded-md overflow-hidden relative group">
          {currentTrack.image ? (
            <img src={currentTrack.image} className="w-full h-full object-cover" alt="" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl bg-zinc-800">🎵</div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
             <Maximize2 size={16} />
          </div>
        </div>
        <div className="overflow-hidden">
          <h4 className="font-semibold text-sm truncate hover:underline cursor-pointer">{currentTrack.title}</h4>
          <p className="text-zinc-400 text-xs truncate hover:underline cursor-pointer">{currentTrack.artist || "Unknown Artist"}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center max-w-[40%] w-full gap-2">
        <div className="flex items-center gap-6">
          <button className="text-zinc-400 hover:text-spotify-green transition"><Shuffle size={18} /></button>
          <button className="text-zinc-400 hover:text-white transition"><SkipBack size={24} fill="currentColor" /></button>
          <button 
            onClick={togglePlay}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
          </button>
          <button className="text-zinc-400 hover:text-white transition"><SkipForward size={24} fill="currentColor" /></button>
          <button className="text-zinc-400 hover:text-spotify-green transition"><Repeat size={18} /></button>
        </div>

        <div className="flex items-center gap-2 w-full max-w-md group">
           <span className="text-[10px] text-zinc-400 min-w-[30px] text-right">{formatTime(progress)}</span>
           <div className="relative flex-1 h-1 bg-zinc-800 rounded-full cursor-pointer overflow-hidden">
             <div 
               className="h-full bg-white group-hover:bg-spotify-green transition-colors" 
               style={{ width: `${(progress / duration) * 100}%` }}
             ></div>
             <input
               type="range"
               min="0"
               max={duration || 0}
               value={progress}
               onChange={(e) => seek(parseFloat(e.target.value))}
               className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
             />
           </div>
           <span className="text-[10px] text-zinc-400 min-w-[30px]">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 w-[30%]">
        <div className="flex items-center gap-2 group w-32">
          <Volume2 size={20} className="text-zinc-400 group-hover:text-white" />
          <div className="relative h-1 flex-1 bg-zinc-800 rounded-full overflow-hidden">
             <div className="h-full bg-white group-hover:bg-spotify-green" style={{ width: `${volume * 100}%` }}></div>
             <input
               type="range"
               min="0"
               max="1"
               step="0.01"
               value={volume}
               onChange={(e) => changeVolume(parseFloat(e.target.value))}
               className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
             />
          </div>
        </div>
        <button 
          onClick={() => setCurrentTrack(null)}
          className="text-zinc-400 hover:text-white transition p-1 hover:bg-white/10 rounded-full"
          title="Close Player"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;