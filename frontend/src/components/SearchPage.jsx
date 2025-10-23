import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { mockCategories, mockPlaylists, mockTracks, mockArtists } from '../mockData';

const SearchPage = ({ setSelectedPlaylist, setCurrentView }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      // Filter mock data based on search query
      const filteredPlaylists = mockPlaylists.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase())
      );
      const filteredTracks = mockTracks.filter(t => 
        t.title.toLowerCase().includes(query.toLowerCase()) || 
        t.artist.toLowerCase().includes(query.toLowerCase())
      );
      const filteredArtists = mockArtists.filter(a => 
        a.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults({ playlists: filteredPlaylists, tracks: filteredTracks, artists: filteredArtists });
    } else {
      setSearchResults(null);
    }
  };

  return (
    <div className="p-8">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#b3b3b3]" size={24} />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full bg-white text-black pl-12 pr-4 py-3 rounded-full text-sm focus:outline-none placeholder-[#757575]"
          />
        </div>
      </div>

      {searchResults ? (
        <div>
          {/* Search Results */}
          {searchResults.tracks.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Songs</h2>
              <div className="space-y-2">
                {searchResults.tracks.map((track) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-4 p-2 rounded hover:bg-[#282828] transition-colors cursor-pointer"
                  >
                    <img src={track.image} alt={track.title} className="w-12 h-12 rounded" />
                    <div className="flex-1">
                      <div className="text-white font-medium">{track.title}</div>
                      <div className="text-sm text-[#b3b3b3]">{track.artist}</div>
                    </div>
                    <div className="text-[#b3b3b3] text-sm">{track.duration}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.artists.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Artists</h2>
              <div className="grid grid-cols-6 gap-4">
                {searchResults.artists.map((artist) => (
                  <div
                    key={artist.id}
                    className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-colors cursor-pointer"
                  >
                    <img src={artist.image} alt={artist.name} className="w-full rounded-full mb-4" />
                    <h3 className="text-white font-semibold truncate">{artist.name}</h3>
                    <p className="text-sm text-[#b3b3b3]">Artist</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.playlists.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Playlists</h2>
              <div className="grid grid-cols-6 gap-4">
                {searchResults.playlists.map((playlist) => (
                  <div
                    key={playlist.id}
                    onClick={() => {
                      setSelectedPlaylist(playlist);
                      setCurrentView('playlist');
                    }}
                    className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-colors cursor-pointer"
                  >
                    <img src={playlist.image} alt={playlist.name} className="w-full rounded-md mb-4" />
                    <h3 className="text-white font-semibold truncate">{playlist.name}</h3>
                    <p className="text-sm text-[#b3b3b3] line-clamp-2">{playlist.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Browse Categories */}
          <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
          <div className="grid grid-cols-4 gap-6">
            {mockCategories.map((category) => (
              <div
                key={category.id}
                style={{ backgroundColor: category.color }}
                className="relative h-48 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              >
                <h3 className="text-white text-2xl font-bold p-4">{category.name}</h3>
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute bottom-0 right-0 w-28 h-28 transform rotate-25 translate-x-4 translate-y-2 shadow-2xl"
                  style={{ transform: 'rotate(25deg) translate(18%, 2%)' }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
