import { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drift',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/200/200?blur=2'
  },
  {
    id: 2,
    title: 'Cybernetic Pulse',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/200/200?blur=2'
  },
  {
    id: 3,
    title: 'Digital Horizon',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/200/200?blur=2'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  }, []);

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - bounds.left) / bounds.width;
      audioRef.current.currentTime = percent * audioRef.current.duration;
      setProgress(percent * 100);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900/80 backdrop-blur-md border border-fuchsia-500/30 rounded-2xl p-4 shadow-[0_0_20px_rgba(217,70,239,0.15)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNext}
      />
      
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.3)] shrink-0">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="flex gap-1 items-end h-4">
                <div className="w-1 bg-cyan-400 animate-[bounce_1s_infinite] h-full"></div>
                <div className="w-1 bg-cyan-400 animate-[bounce_1.2s_infinite] h-2/3"></div>
                <div className="w-1 bg-cyan-400 animate-[bounce_0.8s_infinite] h-4/5"></div>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold truncate text-lg drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
            {currentTrack.title}
          </h3>
          <p className="text-cyan-400 text-sm truncate">{currentTrack.artist}</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={playPrev}
            className="p-2 text-slate-400 hover:text-fuchsia-400 transition-colors"
          >
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlay}
            className="p-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full shadow-[0_0_15px_rgba(217,70,239,0.6)] transition-all transform hover:scale-105"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
          </button>
          <button 
            onClick={playNext}
            className="p-2 text-slate-400 hover:text-fuchsia-400 transition-colors"
          >
            <SkipForward size={20} />
          </button>
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-3">
        <span className="text-xs text-slate-400 w-8 text-right">
          {audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'}
        </span>
        <div 
          className="flex-1 h-1.5 bg-slate-800 rounded-full cursor-pointer relative overflow-hidden group"
          onClick={handleProgressClick}
        >
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs text-slate-400 w-8">
          {audioRef.current && !isNaN(audioRef.current.duration) ? formatTime(audioRef.current.duration) : '0:00'}
        </span>
        
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="ml-2 text-slate-400 hover:text-cyan-400 transition-colors"
        >
          {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
