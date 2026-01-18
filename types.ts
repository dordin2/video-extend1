export interface MeditationSession {
  id: string;
  topic: string;
  duration: string;
  script: string;
  imageUrl?: string;
  audioUrl?: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ImageResolution = '1K' | '2K' | '4K';

export interface GenerationConfig {
  topic: string;
  mood: string;
  duration: string;
  resolution: ImageResolution;
}

export interface AppState {
  view: 'home' | 'create' | 'player';
  activeSession: MeditationSession | null;
  history: MeditationSession[];
}
