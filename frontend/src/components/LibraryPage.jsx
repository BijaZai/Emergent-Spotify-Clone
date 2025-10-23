import React from 'react';
import { mockPlaylists } from '../mockData';
import { Play } from 'lucide-react';

const LibraryPage = ({ setSelectedPlaylist, setCurrentView }) => {
  const handlePlaylistClick = (playlist) => {
    setSelectedPlaylist(playlist);
    setCurrentView('playlist');
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-white mb-8">Your Library</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8">
        <button className="px-4 py-2 bg-white text-black rounded-full text-sm font-semibold hover:scale-105 transition-transform">
          Playlists
        </button>
        <button className="px-4 py-2 bg-[#282828] text-white rounded-full text-sm font-semibold hover:bg-[#3e3e3e] transition-colors">
          Artists
        </button>
        <button className="px-4 py-2 bg-[#282828] text-white rounded-full text-sm font-semibold hover:bg-[#3e3e3e] transition-colors">
          Albums
        </button>
      </div>

      {/* Playlists Grid */}
      <div className="grid grid-cols-6 gap-4">
        {mockPlaylists.map((playlist) => (
          <div
            key={playlist.id}
            onClick={() => handlePlaylistClick(playlist)}
            className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-colors cursor-pointer group"
          >
            <div className="relative mb-4">
              <img src={playlist.image} alt={playlist.name} className="w-full rounded-md shadow-lg" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="absolute bottom-2 right-2 w-12 h-12 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-105 translate-y-2 group-hover:translate-y-0"
              >
                <Play size={20} className="text-black ml-0.5" fill="currentColor" />
              </button>
            </div>
            <h3 className="text-white font-semibold mb-2 truncate">{playlist.name}</h3>
            <p className="text-sm text-[#b3b3b3]">{playlist.tracks} songs</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LibraryPage;
