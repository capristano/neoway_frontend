import httpClient from './httpClient.js';

export async function login({ email, password }) {
  const response = await httpClient.post('/api/users/login', {
    email,
    password,
  });
  return response.data;
}

export async function register(payload) {
  const response = await httpClient.post('/api/users/register', payload);
  return response.data;
}
