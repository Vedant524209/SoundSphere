import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import MusicPlayer from "./components/player/MusicPlayer";

import Home from "./pages/Home";
import Album from "./pages/Album";
import ArtistDashboard from "./pages/ArtistDashboard";
import Playlists from "./pages/Playlists";
import PlaylistDetail from "./pages/PlaylistDetail";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import { AuthProvider } from "./context/AuthContext";
import { PlayerProvider } from "./context/PlayerContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import { useState } from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <AuthProvider>
      <PlayerProvider>
        <BrowserRouter>
          <div className="flex h-screen overflow-hidden bg-black text-white">
            {/* Left Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col relative overflow-hidden">
               <Navbar onSearch={setSearchQuery} />
               
               <main className="flex-1 overflow-y-auto spotify-scroll">
                  <Routes>
                    <Route path="/" element={<Home searchQuery={searchQuery} />} />
                    <Route path="/album/:id" element={<Album />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route element={<ProtectedRoute allowedRoles={["artist"]} />}>
                      <Route path="/dashboard" element={<ArtistDashboard />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={["user", "artist"]} />}>
                      <Route path="/playlists" element={<Playlists />} />
                      <Route path="/playlist/:id" element={<PlaylistDetail />} />
                    </Route>
                  </Routes>
               </main>
            </div>

            {/* Bottom Player */}
            <MusicPlayer />
          </div>
        </BrowserRouter>
      </PlayerProvider>
    </AuthProvider>
  );
}

export default App;