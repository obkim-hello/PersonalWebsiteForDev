import { useAuth } from '@contexts/AuthContext';

interface ApiOptions extends RequestInit {
  requireAuth?: boolean;
}

export const useApi = () => {
  const { token } = useAuth();

  const apiCall = async (url: string, options: ApiOptions = {}) => {
    const { requireAuth = false, ...fetchOptions } = options;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(fetchOptions.headers as Record<string, string>),
    };
    if (requireAuth && token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`${import.meta.env.VITE_API_URL}${url}`, {
      ...fetchOptions,
      headers,
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }
    return response.json();
  };

  return { apiCall };
};


