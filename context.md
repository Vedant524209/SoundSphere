# SoundSphere - Spotify Clone Project Context

## 🎵 Project Overview
SoundSphere is a full-stack music streaming application inspired by Spotify. It features a unified music discovery experience by combining local database tracks with external songs from the Jamendo API.

## 🛠 Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Lucide React (Icons), Framer Motion (Animations).
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT (Authentication), Axios (External API calls).
- **Storage**: ImageKit.io for music and image hosting.

## 🚀 Core Features
1. **Authentication**: JWT-based login and registration with "User" and "Artist" roles.
2. **Unified Search**: Search across local uploads and the Jamendo API simultaneously.
3. **Playlist Management**: Create, view, and add/remove tracks from personal playlists.
4. **Artist Studio**: Dedicated dashboard for artists to upload music and create albums.
5. **Music Player**: Global music player with play/pause functionality and volume control.
6. **Responsive UI**: Premium, dark-themed interface with glassmorphism and smooth transitions.

## 📂 Backend Architecture (`src/`)
- **/routes**:
  - `auth.routes.js`: User registration, login, and profile (`/me`).
  - `musicRoutes.js`: Search, explore, upload, and community content.
  - `playlistRoutes.js`: Full CRUD for user playlists.
- **/controllers**:
  - `auth.controller.js`: Handles JWT generation, password hashing (bcrypt), and cookie management.
  - `musicController.js`: Orchestrates Jamendo API calls and local database operations.
  - `playlistController.js`: Manages playlist logic and track associations.
- **/models**:
  - `user.model.js`: User schema with roles.
  - `music.model.js`: Metadata for uploaded tracks.
  - `album.model.js`: Grouping for music tracks.
  - `playlist.model.js`: User-created collections.
- **/middlewares**:
  - `auth.middleware.js`: Protects routes based on token presence and user role.
- **/services**:
  - `storage.service.js`: Integration with ImageKit for file uploads.

## 🎨 Frontend Architecture (`src/`)
- **/pages**: Home (Explore), Album Detail, Playlists, Artist Dashboard, Auth (Login/Register).
- **/components**:
  - `/layout`: Sidebar and Navbar (Search).
  - `/player`: Global Music Player component.
  - `/ui`: Reusable MusicCard for tracks and albums.
- **/context**: `AuthContext` (User state) and `PlayerContext` (Playback state).
- **/api**: Axios `client.js` with base URL and credentials config.

## 🧹 Recent Optimization (Cleanup)
- **Consolidation**: Redundant music routes and controllers were merged into a single `musicController.js` and `musicRoutes.js`.
- **Bug Fixes**: Fixed playlist creation for artist roles and added missing album detail routes.
- **Styling**: Consolidated CSS into `index.css` and removed unused Vite boilerplate files.
- **Support**: Added form-based playlist creation for better UX (Enter key support).

## 🔑 Environment Variables (`.env`)
- `PORT`: Server port (default 3000).
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret key for token signing.
- `IMAGEKIT_PRIVATE_KEY`: Private key for ImageKit storage.
