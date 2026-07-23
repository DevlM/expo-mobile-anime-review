// store.ts
import { IUser } from '@/types/user';
import { Store } from '@tanstack/store';

interface AuthState {
  isAuthenticated: boolean;
  user: IUser | null;
}

export const authStore = new Store<AuthState>({
  isAuthenticated: false,
  user: null,
});


export const AppLogin = (user: IUser) => {
  authStore.setState(() => ({
    isAuthenticated: true,
    user,
  }));
}

export const AppLogout = () => {
  authStore.setState(() => ({
    isAuthenticated: false,
    user: null,
  }));
}