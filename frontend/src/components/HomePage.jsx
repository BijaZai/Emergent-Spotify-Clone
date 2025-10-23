import React from 'react';
import { mockPlaylists, mockArtists } from '../mockData';
import { Play } from 'lucide-react';

const HomePage = ({ setSelectedPlaylist, setCurrentView, setCurrentTrack }) => {
  const recentlyPlayed = mockPlaylists.slice(0, 6);
  const recommendations = mockPlaylists;

  const handlePlaylistClick = (playlist) => {
    setSelectedPlaylist(playlist);
    setCurrentView('playlist');
  };

  const handlePlayClick = (e, playlist) => {
    e.stopPropagation();
    // Mock playing first track
    setCurrentTrack({
      id: '1',
      title: 'Sample Track',
      artist: playlist.name,
      album: playlist.name,
      duration: '3:30',
      image: playlist.image
    });
  };

  return (
    <div className="p-8">
      {/* Greeting */}
      <h1 className="text-4xl font-bold text-white mb-8">
        Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}
      </h1>

      {/* Recently Played */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {recentlyPlayed.map((playlist) => (
          <div
            key={playlist.id}
            onClick={() => handlePlaylistClick(playlist)}
            className="bg-[#282828] rounded flex items-center overflow-hidden hover:bg-[#3e3e3e] transition-colors cursor-pointer group"
          >
            <img src={playlist.image} alt={playlist.name} className="w-20 h-20" />
            <div className="flex-1 px-4">
              <p className="text-white font-semibold">{playlist.name}</p>
            </div>
            <button
              onClick={(e) => handlePlayClick(e, playlist)}
              className="w-12 h-12 bg-[#1db954] rounded-full mr-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xl hover:scale-105"
            >
              <Play size={20} className="text-black ml-0.5" fill="currentColor" />
            </button>
          </div>
        ))}
      </div>

      {/* Your Top Mixes */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Your top mixes</h2>
          <button className="text-sm text-[#b3b3b3] hover:text-white font-semibold">Show all</button>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {recommendations.map((playlist) => (
            <div
              key={playlist.id}
              onClick={() => handlePlaylistClick(playlist)}
              className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-colors cursor-pointer group"
            >
              <div className="relative mb-4">
                <img src={playlist.image} alt={playlist.name} className="w-full rounded-md shadow-lg" />
                <button
                  onClick={(e) => handlePlayClick(e, playlist)}
                  className="absolute bottom-2 right-2 w-12 h-12 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-105 translate-y-2 group-hover:translate-y-0"
                >
                  <Play size={20} className="text-black ml-0.5" fill="currentColor" />
                </button>
              </div>
              <h3 className="text-white font-semibold mb-2 truncate">{playlist.name}</h3>
              <p className="text-sm text-[#b3b3b3] line-clamp-2">{playlist.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Made For You */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Made for you</h2>
          <button className="text-sm text-[#b3b3b3] hover:text-white font-semibold">Show all</button>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {mockArtists.map((artist) => (
            <div
              key={artist.id}
              className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-colors cursor-pointer group"
            >
              <div className="relative mb-4">
                <img src={artist.image} alt={artist.name} className="w-full rounded-full shadow-lg" />
                <button
                  onClick={(e) => handlePlayClick(e, { name: artist.name, image: artist.image })}
                  className="absolute bottom-2 right-2 w-12 h-12 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-105 translate-y-2 group-hover:translate-y-0"
                >
                  <Play size={20} className="text-black ml-0.5" fill="currentColor" />
                </button>
              </div>
              <h3 className="text-white font-semibold mb-2 truncate">{artist.name}</h3>
              <p className="text-sm text-[#b3b3b3]">Artist</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
