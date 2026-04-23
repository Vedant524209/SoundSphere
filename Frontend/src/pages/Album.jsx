import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client";
import MusicCard from "../components/ui/MusicCard";

const Album = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);

  useEffect(() => {
    client.get(`/music/albums/${id}`).then((res) => {
      setAlbum(res.data);
    });
  }, [id]);

  if (!album) return <p>Loading...</p>;

  return (
    <div className="mt-20 p-6">
      <h1 className="text-2xl text-green-500 mb-4">
        {album.title}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {album.tracks.map((track) => (
          <MusicCard key={track._id} track={track} />
        ))}
      </div>
    </div>
  );
};

export default Album;