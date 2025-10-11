import { create } from 'zustand';

interface TokenState {
  tokens: number;
  setTokens: (tokens: number) => void;
  fetchTokens: (userId: string) => Promise<void>;
  decrement: (userId: string) => Promise<boolean>;
}

export const useTokenStore = create<TokenState>((set) => ({
  tokens: 0,
  setTokens: (tokens) => set({ tokens }),
  fetchTokens: async (userId: string) => {
    try {
      const res = await fetch('/api/get-tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId : userId }),
      });
      const data = await res.json();
      if (res.ok && typeof data.tokens === 'number') {
        set({ tokens: data.tokens });
      }
    } catch (err) {
      // handle error
    }
  },
  decrement: async (userId: string) => {
    try {
      const res = await fetch('/api/decrement-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (res.ok && typeof data.tokens === 'number') {
        set({ tokens: data.tokens });
        return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  },
}));
