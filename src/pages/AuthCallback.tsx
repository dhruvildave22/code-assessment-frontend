import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { User } from '../types';

export default function AuthCallback() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  useEffect(() => {
    const processAuth = async () => {
      try {
        const params = new URLSearchParams(location.search);
        let token = params.get('token');

        if (!token) {
          const res = await api.get<{ token: string }>('/auth/google/callback');
          token = res.data.token;
        }

        if (!token) {
          throw new Error('Missing token from OAuth callback');
        }

        localStorage.setItem('auth_token', token);

        const profileRes = await api.get<User>('/user/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setAuth({ user: profileRes.data, token });
        navigate('/questions', { replace: true });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('OAuth callback error', err);
        navigate('/login', { replace: true });
      }
    };

    void processAuth();
  }, [location.search, navigate, setAuth]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-600 border-t-primary" />
        <p className="text-sm text-slate-300">Signing you in via Google…</p>
      </div>
    </div>
  );
}

