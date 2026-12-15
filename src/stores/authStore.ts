import { create } from 'zustand';

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  login: (user: AuthUser, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: 'demo-jwt-token',
  user: { id: '1', name: 'Олена Ковальчук', email: 'olena@example.com' },
  login: (user, accessToken) => set({ user, accessToken }),
  logout: () => set({ user: null, accessToken: null })
}));
