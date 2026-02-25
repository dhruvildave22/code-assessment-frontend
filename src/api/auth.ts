import api from './axios';
import type { User } from '../types';

export async function fetchProfile() {
  const res = await api.get<User>('/user/profile');
  return res.data;
}

