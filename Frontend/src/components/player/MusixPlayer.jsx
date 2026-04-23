import { usePlayer } from "../../context/PlayerContext";

const MusicPlayer = () => {
  const { currentTrack } = usePlayer();

  return (
    <div className="fixed bottom-0 w-full bg-black p-4">
      {currentTrack ? (
        <>
          <p>{currentTrack.title}</p>
          <audio controls autoPlay src={currentTrack.url} />
        </>
      ) : (
        <p>No track selected</p>
      )}
    </div>
  );
};

export default MusicPlayer;