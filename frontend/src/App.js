import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import HomePage from './components/HomePage';
import SearchPage from './components/SearchPage';
import LibraryPage from './components/LibraryPage';
import PlaylistView from './components/PlaylistView';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <HomePage setSelectedPlaylist={setSelectedPlaylist} setCurrentView={setCurrentView} setCurrentTrack={setCurrentTrack} />;
      case 'search':
        return <SearchPage setSelectedPlaylist={setSelectedPlaylist} setCurrentView={setCurrentView} />;
      case 'library':
        return <LibraryPage setSelectedPlaylist={setSelectedPlaylist} setCurrentView={setCurrentView} />;
      case 'playlist':
        return <PlaylistView playlist={selectedPlaylist} setCurrentTrack={setCurrentTrack} />;
      default:
        return <HomePage setSelectedPlaylist={setSelectedPlaylist} setCurrentView={setCurrentView} setCurrentTrack={setCurrentTrack} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-black">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          selectedPlaylist={selectedPlaylist}
          setSelectedPlaylist={setSelectedPlaylist}
        />
        <div className="flex-1 overflow-y-auto bg-[#121212]">
          {renderContent()}
        </div>
      </div>
      <Player currentTrack={currentTrack} />
    </div>
  );
}

export default App;
