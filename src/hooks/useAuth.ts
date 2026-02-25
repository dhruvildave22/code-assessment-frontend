import { useAuthStore } from '../store/authStore';

export function useAuth() {
  const { user, token, setAuth, setUser, logout } = useAuthStore();
  return { user, token, setAuth, setUser, logout };
}

