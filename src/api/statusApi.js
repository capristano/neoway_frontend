import httpClient from './httpClient.js';

export async function getStatus() {
  const response = await httpClient.get('/api/status');
  return response.data;
}
