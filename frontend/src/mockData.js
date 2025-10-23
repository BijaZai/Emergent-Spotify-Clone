export const mockPlaylists = [
  {
    id: '1',
    name: 'Today\'s Top Hits',
    description: 'Ed Sheeran is on top of the Hottest 50!',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    tracks: 50
  },
  {
    id: '2',
    name: 'RapCaviar',
    description: 'New music from Kendrick Lamar, Travis Scott and more',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    tracks: 50
  },
  {
    id: '3',
    name: 'All Out 2010s',
    description: 'The biggest songs of the 2010s',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop',
    tracks: 150
  },
  {
    id: '4',
    name: 'Rock Classics',
    description: 'Rock legends & epic songs',
    image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop',
    tracks: 100
  },
  {
    id: '5',
    name: 'Chill Hits',
    description: 'Kick back to the best new and recent chill hits',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    tracks: 120
  },
  {
    id: '6',
    name: 'Viva Latino',
    description: 'Today\'s top Latin hits',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop',
    tracks: 50
  }
];

export const mockTracks = [
  {
    id: 't1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '3:20',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop',
    playlistId: '1'
  },
  {
    id: 't2',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: 'Divide',
    duration: '3:53',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop',
    playlistId: '1'
  },
  {
    id: 't3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: '3:23',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&h=100&fit=crop',
    playlistId: '1'
  },
  {
    id: 't4',
    title: 'HUMBLE.',
    artist: 'Kendrick Lamar',
    album: 'DAMN.',
    duration: '2:57',
    image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=100&h=100&fit=crop',
    playlistId: '2'
  },
  {
    id: 't5',
    title: 'SICKO MODE',
    artist: 'Travis Scott',
    album: 'ASTROWORLD',
    duration: '5:12',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&h=100&fit=crop',
    playlistId: '2'
  },
  {
    id: 't6',
    title: 'Someone Like You',
    artist: 'Adele',
    album: '21',
    duration: '4:45',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&h=100&fit=crop',
    playlistId: '3'
  },
  {
    id: 't7',
    title: 'Rolling in the Deep',
    artist: 'Adele',
    album: '21',
    duration: '3:48',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop',
    playlistId: '3'
  },
  {
    id: 't8',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    duration: '5:55',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop',
    playlistId: '4'
  }
];

export const mockCategories = [
  { id: 'c1', name: 'Pop', color: '#8D67AB', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop' },
  { id: 'c2', name: 'Hip-Hop', color: '#E13300', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop' },
  { id: 'c3', name: 'Rock', color: '#DC148C', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=200&h=200&fit=crop' },
  { id: 'c4', name: 'Latin', color: '#D84000', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop' },
  { id: 'c5', name: 'Indie', color: '#8D67AB', image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop' },
  { id: 'c6', name: 'Electronic', color: '#1E3264', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop' },
  { id: 'c7', name: 'R&B', color: '#BA5D07', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop' },
  { id: 'c8', name: 'Country', color: '#777777', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop' }
];

export const mockArtists = [
  { id: 'a1', name: 'The Weeknd', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop', followers: '95M' },
  { id: 'a2', name: 'Ed Sheeran', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop', followers: '85M' },
  { id: 'a3', name: 'Dua Lipa', image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop', followers: '82M' },
  { id: 'a4', name: 'Kendrick Lamar', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=200&h=200&fit=crop', followers: '45M' }
];
