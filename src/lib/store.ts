import { create } from 'zustand';
import { UserRole } from './mockData';

interface AppState {
  userRole: UserRole;
  userName: string;
  setUserRole: (role: UserRole) => void;
  setUserName: (name: string) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  userRole: null,
  userName: '',
  setUserRole: (role) => set({ userRole: role }),
  setUserName: (name) => set({ userName: name }),
  logout: () => set({ userRole: null, userName: '' }),
}));
