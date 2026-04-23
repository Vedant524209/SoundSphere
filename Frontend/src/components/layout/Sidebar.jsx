import { Link, useLocation } from "react-router-dom";
import { Home, LayoutDashboard, LogOut, ListMusic } from "lucide-react";
import useAuth from "../../hooks/useAuth";

const Sidebar = () => {
    const location = useLocation();
    const { user, logout } = useAuth();

    return (
        <div className="w-[280px] bg-black h-screen flex flex-col p-2 gap-2 text-zinc-400 font-bold select-none">
            {/* Navigation Block */}
            <div className="bg-[#121212] rounded-lg p-4 space-y-4">
                 <div className="px-3 pb-2 text-white text-xl font-black">SoundSphere</div>
                 <Link to="/" className={`flex items-center gap-4 px-3 py-2 rounded-md hover:text-white transition ${location.pathname === '/' ? 'text-white' : ''}`}>
                    <Home size={26} /> <span>Home</span>
                 </Link>


                 {user && (
                    <Link to="/playlists" className={`flex items-center gap-4 px-3 py-2 rounded-md hover:text-white transition ${location.pathname === '/playlists' ? 'text-white' : ''}`}>
                        <ListMusic size={26} /> <span>Your Playlists</span>
                    </Link>
                 )}

                 {user?.role === 'artist' && (
                    <Link to="/dashboard" className={`flex items-center gap-4 px-3 py-2 rounded-md hover:text-white transition ${location.pathname === '/dashboard' ? 'text-white' : ''}`}>
                        <LayoutDashboard size={26} /> <span>Artist Dashboard</span>
                    </Link>
                 )}
            </div>

            {/* Spacer to push footer to bottom */}
            <div className="flex-1"></div>

            {/* Footer Section */}
            <div className="bg-[#121212] rounded-lg p-2 space-y-1">
                {user && (
                    <button onClick={logout} className="w-full flex items-center gap-4 px-4 py-3 hover:text-white transition rounded-md">
                        <LogOut size={22} />
                        <span className="text-sm">Logout</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
