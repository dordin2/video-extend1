import React, { useState } from 'react';
import { Play, Sparkles, Image as ImageIcon, Clock, Wind } from 'lucide-react';
import { GenerationConfig, ImageResolution } from '../types';

interface MeditationCreatorProps {
  onGenerate: (config: GenerationConfig) => void;
  isGenerating: boolean;
}

const MeditationCreator: React.FC<MeditationCreatorProps> = ({ onGenerate, isGenerating }) => {
  const [topic, setTopic] = useState('');
  const [mood, setMood] = useState('Calm');
  const [duration, setDuration] = useState('5 minutes');
  const [resolution, setResolution] = useState<ImageResolution>('1K');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    onGenerate({ topic, mood, duration, resolution });
  };

  const moods = ['Calm', 'Energizing', 'Sleepy', 'Focus', 'Gratitude', 'Healing'];
  const durations = ['2 minutes', '5 minutes', '10 minutes', '15 minutes'];
  const resolutions: ImageResolution[] = ['1K', '2K', '4K'];

  return (
    <div className="w-full max-w-2xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
          Create Your Sanctuary
        </h1>
        <p className="text-slate-400 text-lg">
          Design a personalized meditation session powered by AI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">
        
        {/* Topic Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-indigo-300">
            <Sparkles className="w-4 h-4" />
            What is on your mind?
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Anxiety about public speaking, Morning positive affirmations..."
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mood Selection */}
            <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-indigo-300">
                <Wind className="w-4 h-4" />
                Desired Mood
            </label>
            <div className="flex flex-wrap gap-2">
                {moods.map((m) => (
                <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    mood === m 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                >
                    {m}
                </button>
                ))}
            </div>
            </div>

            {/* Duration Selection */}
            <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-indigo-300">
                <Clock className="w-4 h-4" />
                Duration
            </label>
            <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
            >
                {durations.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            </div>
        </div>

        {/* Image Resolution */}
        <div className="space-y-2 pt-2 border-t border-white/5">
          <label className="flex items-center gap-2 text-sm font-medium text-indigo-300">
            <ImageIcon className="w-4 h-4" />
            Visual Quality (Nano Banana Pro)
          </label>
          <div className="grid grid-cols-3 gap-4">
            {resolutions.map((res) => (
              <button
                key={res}
                type="button"
                onClick={() => setResolution(res)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                  resolution === res
                    ? 'border-indigo-500 bg-indigo-500/20 text-white'
                    : 'border-slate-700 bg-slate-900/30 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <span className="text-lg font-bold">{res}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 px-1">
            Higher resolutions (4K) use the advanced <code>gemini-3-pro-image-preview</code> model for stunning clarity.
          </p>
        </div>

        <button
            type="submit"
            disabled={isGenerating || !topic}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
                isGenerating 
                ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-xl shadow-indigo-900/40'
            }`}
        >
            {isGenerating ? (
                <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" />
                    Crafting Experience...
                </>
            ) : (
                <>
                    <Play className="w-5 h-5 fill-current" />
                    Begin Journey
                </>
            )}
        </button>

      </form>
    </div>
  );
};

export default MeditationCreator;
