import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  Settings,
  Tv,
  Sun,
  Moon,
  FastForward,
  Check,
  Keyboard,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { VideoServer } from '../../types/anime';
import { useApp } from '../../context/AppContext';

interface CustomVideoPlayerProps {
  server: VideoServer;
  animeTitle: string;
  episodeNumber: number;
  animeId: string;
  animePoster: string;
  episodeId: string;
  episodeTitle: string;
  totalEpisodes: number | string;
  onEnded?: () => void;
  initialTime?: number;
}

export const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({
  server,
  animeTitle,
  episodeNumber,
  animeId,
  animePoster,
  episodeId,
  episodeTitle,
  totalEpisodes,
  onEnded,
  initialTime = 0,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    isTheaterMode,
    setIsTheaterMode,
    isLightsOff,
    setIsLightsOff,
    recordHistory,
  } = useApp();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [showHotkeysModal, setShowHotkeysModal] = useState(false);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [showResumeNotice, setShowResumeNotice] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const controlsTimeoutRef = useRef<number | null>(null);

  // Format time mm:ss or hh:mm:ss
  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return '00:00';
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = Math.floor(timeInSeconds % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Resume timestamp
  useEffect(() => {
    if (initialTime && initialTime > 15 && videoRef.current) {
      videoRef.current.currentTime = initialTime;
      setShowResumeNotice(true);
      const t = setTimeout(() => setShowResumeNotice(false), 4000);
      return () => clearTimeout(t);
    }
  }, [initialTime, server]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 0;
    setCurrentTime(curr);
    setDuration(dur);

    if (videoRef.current.buffered.length > 0) {
      const lastBuffered = videoRef.current.buffered.end(videoRef.current.buffered.length - 1);
      setBufferedEnd(lastBuffered);
    }

    if (Math.floor(curr) % 3 === 0 && curr > 0) {
      recordHistory({
        animeId,
        animeTitle,
        animePoster,
        episodeId,
        episodeNumber,
        episodeTitle,
        progressSeconds: curr,
        durationSeconds: dur || 1440,
        watchedAt: Date.now(),
        totalEpisodes,
      });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.volume = volume || 0.5;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const skipTime = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(
      0,
      Math.min(videoRef.current.duration, videoRef.current.currentTime + seconds)
    );
  };

  const changeSpeed = (speed: number) => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = speed;
    setPlaybackSpeed(speed);
    setShowSpeedMenu(false);
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      window.clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
        setShowSpeedMenu(false);
        setShowHotkeysModal(false);
      }
    }, 3000);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 't':
          e.preventDefault();
          setIsTheaterMode((prev) => !prev);
          break;
        case 'l':
          e.preventDefault();
          skipTime(10);
          break;
        case 'j':
          e.preventDefault();
          skipTime(-10);
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'arrowright':
          e.preventDefault();
          skipTime(5);
          break;
        case 'arrowleft':
          e.preventDefault();
          skipTime(-5);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isMuted, volume]);

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  return (
    <div className="relative group/player">
      {/* Ambient Lighting Glow behind Video Player */}
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-600/30 via-cyan-500/20 to-rose-600/30 rounded-3xl blur-2xl opacity-60 group-hover/player:opacity-90 transition-opacity duration-700 pointer-events-none" />

      {/* Main Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          if (isPlaying) setShowControls(false);
        }}
        className={`relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border border-white/10 select-none ${
          isTheaterMode ? 'max-w-none' : ''
        }`}
      >
        {/* Video Element */}
        <video
          ref={videoRef}
          src={server.url}
          onClick={togglePlay}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onWaiting={() => setIsBuffering(true)}
          onPlaying={() => setIsBuffering(false)}
          onEnded={() => {
            setIsPlaying(false);
            if (onEnded) onEnded();
          }}
          className="w-full h-full object-contain cursor-pointer"
          playsInline
        />

        {/* Buffering Spinner */}
        {isBuffering && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/40 backdrop-blur-sm z-30">
            <div className="w-14 h-14 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Resume notice */}
        {showResumeNotice && (
          <div className="absolute top-5 left-5 z-30 bg-black/80 backdrop-blur-xl border border-brand-500/50 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.5)] animate-in fade-in">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping"></span>
            Melanjutkan tontonan dari {formatTime(initialTime)}
          </div>
        )}

        {/* Big Center Play/Pause button on pause */}
        {!isPlaying && !isBuffering && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer z-20 group"
          >
            <div className="w-20 h-20 rounded-3xl bg-brand-600/90 text-white flex items-center justify-center shadow-[0_0_40px_rgba(244,63,94,0.9)] transform group-hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md">
              <Play className="w-10 h-10 fill-white ml-1" />
            </div>
          </div>
        )}

        {/* Top Control Bar */}
        <div
          className={`absolute top-0 left-0 right-0 p-5 bg-gradient-to-b from-black/90 via-black/50 to-transparent flex items-center justify-between text-white z-30 transition-opacity duration-300 ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="min-w-0 pr-4">
            <h3 className="text-xs sm:text-sm font-black truncate drop-shadow-md flex items-center gap-2">
              <span>{animeTitle}</span>
              <span className="text-brand-400">• Ep {episodeNumber}</span>
            </h3>
            <span className="text-[11px] text-gray-300 font-medium">{server.name}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Skip Intro */}
            <button
              onClick={() => skipTime(85)}
              className="text-[11px] font-black bg-white/10 hover:bg-brand-600 text-white px-3 py-1.5 rounded-xl border border-white/15 transition-all flex items-center gap-1.5 shadow-md active:scale-95"
              title="Lewati Intro (+85s)"
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>Skip Intro</span>
            </button>

            {/* Matikan Lampu */}
            <button
              onClick={() => setIsLightsOff(!isLightsOff)}
              className={`p-2 rounded-xl border transition-all ${
                isLightsOff
                  ? 'bg-amber-500 text-black border-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.8)]'
                  : 'bg-white/10 text-gray-300 hover:text-white border-white/15'
              }`}
              title="Mode Matikan Lampu"
            >
              {isLightsOff ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Theater Mode */}
            <button
              onClick={() => setIsTheaterMode(!isTheaterMode)}
              className={`p-2 rounded-xl border transition-all hidden sm:block ${
                isTheaterMode
                  ? 'bg-brand-600 text-white border-brand-500 shadow-[0_0_15px_rgba(244,63,94,0.8)]'
                  : 'bg-white/10 text-gray-300 hover:text-white border-white/15'
              }`}
              title="Mode Bioskop (T)"
            >
              <Tv className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div
          className={`absolute bottom-0 left-0 right-0 px-5 pt-12 pb-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-30 transition-opacity duration-300 ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Seekbar Slider */}
          <div className="relative mb-3 group/slider flex items-center">
            {/* Buffer Bar */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 bg-white/20 rounded-full pointer-events-none"
              style={{ width: `${(bufferedEnd / (duration || 1)) * 100}%` }}
            />

            {/* Played Bar */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 bg-gradient-to-r from-brand-600 to-rose-500 rounded-full pointer-events-none shadow-[0_0_12px_rgba(244,63,94,0.9)]"
              style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
            />

            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-2 bg-gray-800/80 rounded-full appearance-none cursor-pointer focus:outline-none relative z-10 opacity-0 group-hover/slider:opacity-100 transition-opacity"
            />
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between text-white text-xs">
            {/* Left Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="p-1.5 rounded-xl hover:bg-white/10 hover:text-brand-400 transition-colors"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
              </button>

              <button
                onClick={() => skipTime(-10)}
                className="p-1.5 text-gray-300 hover:text-white transition-colors"
                title="Mundur 10s (J)"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => skipTime(10)}
                className="p-1.5 text-gray-300 hover:text-white transition-colors"
                title="Maju 10s (L)"
              >
                <RotateCw className="w-4 h-4" />
              </button>

              {/* Volume */}
              <div className="flex items-center gap-1.5 group/vol">
                <button
                  onClick={toggleMute}
                  className="p-1.5 text-gray-300 hover:text-white transition-colors"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-brand-500" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer hidden sm:block"
                />
              </div>

              {/* Time */}
              <div className="text-[11px] text-gray-300 font-mono tracking-wider ml-1">
                <span>{formatTime(currentTime)}</span>
                <span className="text-gray-500 mx-1">/</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5 relative">
              {/* Playback Speed */}
              <div className="relative">
                <button
                  onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-[11px] font-bold flex items-center gap-1 transition-all"
                >
                  <span>{playbackSpeed}x</span>
                </button>

                {showSpeedMenu && (
                  <div className="absolute bottom-full right-0 mb-2 bg-dark-card/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-1.5 shadow-2xl z-40 min-w-[90px] animate-in fade-in">
                    <div className="text-[10px] text-gray-400 font-black px-2 py-1 uppercase tracking-wider border-b border-white/10">
                      Kecepatan
                    </div>
                    {speeds.map((s) => (
                      <button
                        key={s}
                        onClick={() => changeSpeed(s)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-xl transition-colors ${
                          playbackSpeed === s
                            ? 'bg-brand-600 text-white font-black'
                            : 'text-gray-300 hover:bg-dark-hover'
                        }`}
                      >
                        <span>{s}x</span>
                        {playbackSpeed === s && <Check className="w-3 h-3" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Quality badge */}
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-lg bg-brand-600/30 text-brand-400 border border-brand-500/40">
                {server.quality || '1080p'}
              </span>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="p-1.5 rounded-xl text-gray-300 hover:text-white transition-colors"
                title="Layar Penuh (F)"
              >
                {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
