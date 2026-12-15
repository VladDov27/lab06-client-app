import { create } from 'zustand';
import { NotificationItem } from '../types';

interface NotificationState {
  notifications: NotificationItem[];
  addNotification: (title: string, message: string) => void;
  markAllAsRead: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [
    {
      id: 'init-1',
      title: 'Система готова',
      message: 'WebSocket-клієнт ініціалізовано',
      createdAt: new Date().toLocaleString('uk-UA'),
      read: false
    }
  ],
  addNotification: (title, message) =>
    set((state) => ({
      notifications: [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title,
          message,
          createdAt: new Date().toLocaleString('uk-UA'),
          read: false
        },
        ...state.notifications
      ]
    })),
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true }))
    }))
}));
