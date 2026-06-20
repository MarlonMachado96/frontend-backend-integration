import api from '../api/axios';

export async function listCategories() {
  const { data } = await api.get('/api/satellites/categories');
  return data;
}

export async function listSatellites(category) {
  const params = category && category !== 'all' ? { category } : {};
  const { data } = await api.get('/api/satellites', { params });
  return data;
}

export async function getSatellite(id) {
  const { data } = await api.get(`/api/satellites/${id}`);
  return data;
}

export async function createSatellite(payload) {
  const { data } = await api.post('/api/satellites', payload);
  return data;
}

export async function updateSatellite(id, payload) {
  const { data } = await api.put(`/api/satellites/${id}`, payload);
  return data;
}

export async function deleteSatellite(id) {
  await api.delete(`/api/satellites/${id}`);
}
