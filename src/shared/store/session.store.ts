import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '@/shared/types';

type SessionStatus = 'loading' | 'unauthenticated' | 'authenticated';

type SessionState = {
  status: SessionStatus;
  user: User | null;
  token: string | null;
  login: (payload: { user: User; token: string }) => void;
  logout: () => void;
  clear: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      status: 'unauthenticated',
      user: null,
      token: null,
      login: ({ user, token }) => set({ status: 'authenticated', user, token }),
      logout: () => set({ status: 'unauthenticated', user: null, token: null }),
      clear: () => set({ status: 'unauthenticated', user: null, token: null }),
    }),
    {
      name: 'lms.session',
      storage: createJSONStorage(() => window.localStorage),
      partialize: (s) => ({ user: s.user, token: s.token, status: s.status }),
      onRehydrateStorage: () => (state) => {
        if (state && state.token && state.user) state.status = 'authenticated';
      },
    }
  )
);
