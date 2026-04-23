import { Search, Bell, UserCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onSearch }) => {
    const [inputValue, setInputValue] = useState("");
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            onSearch?.(inputValue);
        }, 500); // 500ms debounce delay

        return () => clearTimeout(timeoutId);
    }, [inputValue, onSearch]);

    return (
        <div className="h-16 bg-zinc-950/50 backdrop-blur-md px-6 flex justify-between items-center sticky top-0 z-50 border-b border-white/5">
            <div className="flex items-center gap-4 flex-1">
                <div className="flex items-center gap-2 mr-4">
                    <button onClick={() => navigate(-1)} className="p-1.5 bg-black rounded-full text-zinc-400 hover:text-white transition">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={() => navigate(1)} className="p-1.5 bg-black rounded-full text-zinc-400 hover:text-white transition">
                        <ChevronRight size={20} />
                    </button>
                </div>
                
                <div className="relative max-w-md w-full group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-white transition" size={18} />
                    <input
                        type="text"
                        placeholder="What do you want to listen to?"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="w-full bg-zinc-900 border border-transparent focus:border-white/20 p-2.5 pl-10 rounded-full text-sm outline-none transition-all duration-300"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-4">
                        <button className="text-zinc-400 hover:text-white transition">
                            <Bell size={20} />
                        </button>
                        <div className="flex items-center gap-2 bg-black p-1 pr-3 rounded-full border border-white/10 hover:border-white/20 transition cursor-pointer group">
                             <div className="w-7 h-7 bg-zinc-800 rounded-full flex items-center justify-center text-xs">
                                 {user.username?.[0]?.toUpperCase()}
                             </div>
                             <span className="text-sm font-medium">{user.username}</span>
                             <button 
                                onClick={logout}
                                className="ml-2 text-xs text-zinc-500 hover:text-red-500 transition"
                             >
                                Logout
                             </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-4 font-bold">
                        <button 
                            onClick={() => navigate("/register")}
                            className="text-zinc-400 hover:text-white transition text-sm"
                        >
                            Sign up
                        </button>
                        <button 
                            onClick={() => navigate("/login")}
                            className="bg-white text-black px-8 py-2.5 rounded-full hover:scale-105 transition text-sm"
                        >
                            Log in
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;