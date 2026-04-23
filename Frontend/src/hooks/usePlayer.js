import { usePlayer as usePlayerContext } from "../context/PlayerContext";

/**
 * Custom hook to access the global player state and controls.
 */
const usePlayer = () => {
    return usePlayerContext();
};

export default usePlayer;
