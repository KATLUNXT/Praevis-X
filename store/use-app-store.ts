import { create } from "zustand"
import { nanoid } from "nanoid"

const BACKEND_URL = "http://localhost:8000";

// This is the data structure for a full analysis "attachment"
export interface AnalysisData {
  mrs_score: number;
  risk_index: number;
  verdict: string;
  pain_points: string[];
  keywords: string[];
  behavioral_twins: { name: string; description: string }[];
  reddit_posts: { title: string; text: string }[];
  google_trend: number[];
  monte_carlo_points: number[][];
}

// This is the data structure for a single message in the chat
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  analysis?: AnalysisData; // The AI's analysis can be attached to its message
  isLoading?: boolean; // To show a loading state for the AI's response
}

interface AppState {
  messages: Message[];
  isLoading: boolean;
  isAudioPlaying: boolean;
  
  // The primary function is now to send the whole conversation to the backend
  sendMessage: (userMessageContent: string) => Promise<void>;
  
  playAudio: (text: string) => Promise<void>;
  resetChat: () => void;
}

const initialMessage: Message = {
    id: nanoid(),
    role: 'assistant',
    content: "Hello! I'm Praevis X. Describe your business idea, and I'll give you a brutally honest analysis of its potential.",
};

export const useAppStore = create<AppState>((set, get) => ({
  messages: [initialMessage],
  isLoading: false,
  isAudioPlaying: false,

  playAudio: async (text: string) => {
    if (get().isAudioPlaying) return;
    set({ isAudioPlaying: true });
    try {
      const response = await fetch(`${BACKEND_URL}/api/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!response.ok) throw new Error("Failed to fetch audio from backend.");
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.play();
      audio.onended = () => { set({ isAudioPlaying: false }); URL.revokeObjectURL(audioUrl); };
      audio.onerror = () => { set({ isAudioPlaying: false }); }
    } catch (error) {
      console.error("Audio playback error:", error);
      set({ isAudioPlaying: false });
    }
  },

  sendMessage: async (userMessageContent: string) => {
    if (get().isLoading) return;

    // 1. Create the new user message and add it to the message list
    const userMessage: Message = {
      id: nanoid(),
      role: 'user',
      content: userMessageContent,
    };
    
    // 2. Add a placeholder for the AI's response to show a loading state
    const assistantMessagePlaceholder: Message = {
        id: nanoid(),
        role: 'assistant',
        content: '',
        isLoading: true,
    }

    set(state => ({
      messages: [...state.messages, userMessage, assistantMessagePlaceholder],
      isLoading: true,
    }));
    
    try {
        // 3. Send the *entire* message history to the backend
        const conversationHistory = get().messages.filter(msg => !msg.isLoading).map(({ role, content }) => ({ role, content }));
        
        const response = await fetch(`${BACKEND_URL}/api/chat`, { // We'll create this new endpoint
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ messages: conversationHistory })
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.detail || "The server returned an error.");
        }
        
        const result = await response.json();
        
        // 4. Create the final AI message with the received data
        const assistantMessage: Message = {
            id: nanoid(),
            role: 'assistant',
            content: result.content, // The AI's conversational response
            analysis: result.analysis_data, // The attached analysis, if any
        };
        
        // 5. Replace the placeholder with the final AI message
        set(state => ({
            messages: [...state.messages.filter(msg => !msg.isLoading), assistantMessage],
            isLoading: false,
        }));
        
        // 6. Play the audio of the AI's response
        get().playAudio(result.content);

    } catch (e: any) {
        const errorMessage = `Sorry, I've run into a problem. Is the Python server running? (Error: ${e.message})`;
        const errorResponseMessage: Message = {
            id: nanoid(),
            role: 'assistant',
            content: errorMessage,
        }
        set(state => ({
            messages: [...state.messages.filter(msg => !msg.isLoading), errorResponseMessage],
            isLoading: false,
        }));
    }
  },

  resetChat: () => set({
    messages: [initialMessage],
    isLoading: false,
    isAudioPlaying: false
  }),
}));