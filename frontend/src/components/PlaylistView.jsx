import React from 'react';
import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react';
import { mockTracks } from '../mockData';

const PlaylistView = ({ playlist, setCurrentTrack }) => {
  if (!playlist) return null;

  // Get tracks for this playlist
  const playlistTracks = mockTracks.filter(t => t.playlistId === playlist.id);
  if (playlistTracks.length === 0) {
    // If no specific tracks, show all mock tracks
    playlistTracks.push(...mockTracks.slice(0, 8));
  }

  const handleTrackClick = (track) => {
    setCurrentTrack(track);
  };

  return (
    <div>
      {/* Playlist Header */}
      <div className="bg-gradient-to-b from-[#5038a0] to-[#121212] p-8 flex items-end gap-6">
        <img
          src={playlist.image}
          alt={playlist.name}
          className="w-56 h-56 rounded shadow-2xl"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold text-white mb-2">PLAYLIST</p>
          <h1 className="text-7xl font-bold text-white mb-6">{playlist.name}</h1>
          <p className="text-[#b3b3b3] mb-4">{playlist.description}</p>
          <div className="flex items-center gap-2 text-sm text-white">
            <span className="font-semibold">Spotify</span>
            <span>•</span>
            <span>{playlist.tracks || playlistTracks.length} songs</span>
          </div>
        </div>
      </div>

      {/* Playlist Controls */}
      <div className="bg-gradient-to-b from-[#121212]/60 to-[#121212] p-8 flex items-center gap-8">
        <button className="w-14 h-14 bg-[#1db954] rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl">
          <Play size={24} className="text-black ml-1" fill="currentColor" />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Heart size={32} />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <MoreHorizontal size={32} />
        </button>
      </div>

      {/* Track List */}
      <div className="px-8 pb-8">
        {/* Header */}
        <div className="grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-4 py-2 border-b border-[#282828] text-[#b3b3b3] text-sm mb-2">
          <div className="text-center">#</div>
          <div>TITLE</div>
          <div>ALBUM</div>
          <div className="flex justify-end">
            <Clock size={16} />
          </div>
        </div>

        {/* Tracks */}
        <div className="space-y-1">
          {playlistTracks.map((track, index) => (
            <div
              key={track.id}
              onClick={() => handleTrackClick(track)}
              className="grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-4 py-3 rounded hover:bg-[#282828] transition-colors cursor-pointer group"
            >
              <div className="text-[#b3b3b3] text-sm text-center group-hover:hidden">{index + 1}</div>
              <div className="hidden group-hover:block text-center">
                <Play size={16} className="text-white" fill="currentColor" />
              </div>
              <div className="flex items-center gap-3">
                <img src={track.image} alt={track.title} className="w-10 h-10 rounded" />
                <div>
                  <div className="text-white text-sm font-medium">{track.title}</div>
                  <div className="text-[#b3b3b3] text-sm">{track.artist}</div>
                </div>
              </div>
              <div className="flex items-center text-[#b3b3b3] text-sm">{track.album}</div>
              <div className="flex items-center justify-end text-[#b3b3b3] text-sm">{track.duration}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaylistView;
