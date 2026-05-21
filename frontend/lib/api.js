'use client';

import { DEFAULT_API_URL, STORAGE_KEYS } from './constants';

const API_URL = process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;

const defaultHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.TOKEN) : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const getUser = () => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(STORAGE_KEYS.USER);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const request = async (path, options = {}) => {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...defaultHeaders(), ...(options.headers || {}) },
  });
  return res.json();
};

export const loginUser = (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) });
export const registerUser = (body) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) });
export const fetchListings = (query = {}) => {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });
  return request(`/api/listings?${params.toString()}`);
};
export const fetchSavedListings = () => request('/api/saves');
export const saveListing = (listingId) => request('/api/saves', { method: 'POST', body: JSON.stringify({ listingId }) });
export const unsaveListing = (listingId) => request(`/api/saves/${listingId}`, { method: 'DELETE' });
export const getToken = () => (typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.TOKEN) : null);
