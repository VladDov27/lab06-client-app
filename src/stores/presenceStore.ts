import { create } from 'zustand';

interface PresenceState {
  onlineUserIds: string[];
  setOnline: (userId: string) => void;
  setOffline: (userId: string) => void;
  setOnlineList: (ids: string[]) => void;
}

export const usePresenceStore = create<PresenceState>((set) => ({
  onlineUserIds: ['1', '3'],
  setOnline: (userId) =>
    set((state) => ({
      onlineUserIds: state.onlineUserIds.includes(userId)
        ? state.onlineUserIds
        : [...state.onlineUserIds, userId]
    })),
  setOffline: (userId) =>
    set((state) => ({
      onlineUserIds: state.onlineUserIds.filter((id) => id !== userId)
    })),
  setOnlineList: (ids) => set({ onlineUserIds: ids })
}));
