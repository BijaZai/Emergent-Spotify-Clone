import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Maximize2, Heart } from 'lucide-react';
import { Slider } from './ui/slider';

const Player = ({ currentTrack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([70]);
  const [progress, setProgress] = useState([0]);

  if (!currentTrack) {
    return null;
  }

  return (
    <div className="h-24 bg-[#181818] border-t border-[#282828] px-4 flex items-center justify-between">
      {/* Left - Track Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <img
          src={currentTrack.image}
          alt={currentTrack.title}
          className="w-14 h-14 rounded"
        />
        <div className="flex-1 min-w-0">
          <div className="text-white text-sm font-medium truncate">{currentTrack.title}</div>
          <div className="text-[#b3b3b3] text-xs truncate">{currentTrack.artist}</div>
        </div>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Heart size={16} />
        </button>
      </div>

      {/* Center - Controls */}
      <div className="flex flex-col items-center w-[40%]">
        <div className="flex items-center gap-4 mb-2">
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Shuffle size={16} />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause size={16} className="text-black" fill="currentColor" />
            ) : (
              <Play size={16} className="text-black ml-0.5" fill="currentColor" />
            )}
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Repeat size={16} />
          </button>
        </div>
        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-[#b3b3b3] w-10 text-right">0:00</span>
          <Slider
            value={progress}
            onValueChange={setProgress}
            max={100}
            step={1}
            className="flex-1"
          />
          <span className="text-xs text-[#b3b3b3] w-10">{currentTrack.duration}</span>
        </div>
      </div>

      {/* Right - Volume */}
      <div className="flex items-center gap-3 w-[30%] justify-end">
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Maximize2 size={16} />
        </button>
        <Volume2 size={16} className="text-[#b3b3b3]" />
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={100}
          step={1}
          className="w-24"
        />
      </div>
    </div>
  );
};

export default Player;
