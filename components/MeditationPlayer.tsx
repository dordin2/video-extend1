import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { MeditationSession } from '../types';

interface MeditationPlayerProps {
  session: MeditationSession;
  onExit: () => void;
}

const MeditationPlayer: React.FC<MeditationPlayerProps> = ({ session, onExit }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
        // Auto-play when mounted if audio is ready
        audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.log("Autoplay blocked", e));
    }
    return () => {
        if (audioRef.current) {
            audioRef.current.pause();
        }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(100);
  };

  const handleRestart = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-black flex flex-col">
        {/* Background Image Layer */}
        <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-80"
            style={{ backgroundImage: `url(${session.imageUrl || 'https://picsum.photos/1920/1080?blur'})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col h-full">
            {/* Header */}
            <div className="p-6 flex justify-between items-center">
                <button 
                    onClick={onExit}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 px-4 py-2 rounded-full backdrop-blur-md"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>End Session</span>
                </button>
            </div>

            {/* Main Visual/Text Area */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <h2 className="text-3xl md:text-5xl font-light text-white mb-6 drop-shadow-lg tracking-wide">
                    {session.topic}
                </h2>
                
                {/* Subtle Breathing Circle Animation */}
                <div className={`w-32 h-32 md:w-48 md:h-48 rounded-full border border-white/20 flex items-center justify-center mb-12 transition-all duration-[4000ms] ease-in-out ${isPlaying ? 'scale-125 border-white/40' : 'scale-100'}`}>
                    <div className={`w-24 h-24 md:w-36 md:h-36 rounded-full bg-white/10 blur-xl transition-all duration-[4000ms] ease-in-out ${isPlaying ? 'scale-150 opacity-50' : 'scale-100 opacity-20'}`} />
                </div>

                <div className="max-w-2xl bg-black/30 backdrop-blur-sm p-6 rounded-2xl border border-white/5 text-slate-200 text-lg leading-relaxed max-h-[200px] overflow-y-auto scrollbar-hide text-opacity-90">
                    <p className="italic opacity-80 text-sm mb-2">Meditation Script Preview</p>
                    {session.script.slice(0, 300)}...
                </div>
            </div>

            {/* Controls */}
            <div className="p-8 pb-12 w-full max-w-3xl mx-auto space-y-6">
                {/* Progress Bar */}
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const percent = x / rect.width;
                    if(audioRef.current && Number.isFinite(audioRef.current.duration)) {
                        audioRef.current.currentTime = percent * audioRef.current.duration;
                    }
                }}>
                    <div 
                        className="h-full bg-indigo-400 rounded-full transition-all duration-100" 
                        style={{ width: `${progress}%` }} 
                    />
                </div>

                <div className="flex items-center justify-center gap-8">
                    <button onClick={handleRestart} className="text-white/60 hover:text-white transition-colors p-2">
                        <RotateCcw className="w-6 h-6" />
                    </button>
                    
                    <button 
                        onClick={togglePlay} 
                        className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-indigo-900 hover:scale-105 transition-all shadow-xl shadow-white/10"
                    >
                        {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current translate-x-1" />}
                    </button>

                    <button 
                        onClick={() => {
                            if (audioRef.current) audioRef.current.muted = !isMuted;
                            setIsMuted(!isMuted);
                        }} 
                        className="text-white/60 hover:text-white transition-colors p-2"
                    >
                        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                    </button>
                </div>
            </div>
        </div>

        {session.audioUrl && (
            <audio
                ref={audioRef}
                src={session.audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
            />
        )}
    </div>
  );
};

export default MeditationPlayer;
