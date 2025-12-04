import axios from 'axios';

const httpClient = axios.create({
  baseURL: '',
});

export function setAuthToken(token) {
  if (typeof window !== 'undefined') {
    if (token) {
      window.localStorage.setItem('authToken', token);
    } else {
      window.localStorage.removeItem('authToken');
    }
  }

  if (token) {
    httpClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete httpClient.defaults.headers.common.Authorization;
  }
}

export function loadStoredToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem('authToken');
}

const stored = loadStoredToken();
if (stored) {
  setAuthToken(stored);
}

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if ((status === 401 || status === 403) && typeof window !== 'undefined') {
      setAuthToken(null);
      window.location.href = '/';
    }
    return Promise.reject(error);
  },
);

export default httpClient;
