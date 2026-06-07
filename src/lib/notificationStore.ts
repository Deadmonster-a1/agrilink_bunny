import { create } from 'zustand';

export type NotificationType = 'match' | 'insight' | 'alert' | 'admin';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [
    {
      id: '1',
      type: 'match',
      title: 'New Market Match',
      message: 'Global Agro Exports is looking for 500 Quintals of Chilli near you.',
      read: false,
      createdAt: new Date().toISOString(),
      actionUrl: '/farmer/dashboard'
    },
    {
      id: '2',
      type: 'insight',
      title: 'AI Insight',
      message: 'Strong export demand expected in Guntur region for coming quarter for Red Chilli.',
      read: false,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      actionUrl: '/farmer/insights'
    }
  ],
  unreadCount: 2,
  addNotification: (notification) => set((state) => {
    const newNotifications = [
      {
        ...notification,
        id: Math.random().toString(36).substring(2, 9),
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...state.notifications
    ];
    return {
      notifications: newNotifications,
      unreadCount: newNotifications.filter(n => !n.read).length
    };
  }),
  markAsRead: (id) => set((state) => {
    const newNotifications = state.notifications.map((n) => 
      n.id === id ? { ...n, read: true } : n
    );
    return {
      notifications: newNotifications,
      unreadCount: newNotifications.filter(n => !n.read).length
    };
  }),
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
    unreadCount: 0
  })),
  clearAll: () => set({ notifications: [], unreadCount: 0 })
}));
