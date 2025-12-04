import httpClient from './httpClient.js';

export async function getPeople({ page, limit, sortBy, sortOrder }) {
  const response = await httpClient.get('/api/person', {
    params: {
      page,
      limit,
      sortBy,
      sortOrder,
    },
  });
  return response.data;
}

export async function createPerson(payload) {
  const response = await httpClient.post('/api/person', payload);
  return response.data;
}

export async function updatePerson(id, payload) {
  const response = await httpClient.put(`/api/person/${id}`, payload);
  return response.data;
}

export async function deletePerson(id) {
  const response = await httpClient.delete(`/api/person/${id}`);
  return response.data;
}

export async function validateCpfCnpj(value) {
  const response = await httpClient.post('/api/person/validate', {
    value,
  });
  return response.data;
}
