import axios from 'axios';

export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:5025/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  register: (nome, email, password, telefone) =>
    api.post('/auth/register', { nome, email, password, telefone }),
};

export const userAPI = {
  getById: (id) => api.get(`/utilizadores/${id}`),
  update: (id, data) => api.put(`/utilizadores/${id}`, data),
};

export const veiculoAPI = {
  getAll: ()           => api.get('/veiculos'),
  create: (data)       => api.post('/veiculos', data),
  update: (id, data)   => api.put(`/veiculos/${id}`, data),
  delete: (id)         => api.delete(`/veiculos/${id}`),
};

export const pedidoAPI = {
  getAll: ()     => api.get('/pedidos'),
  create: (data) => api.post('/pedidos', data),
  delete: (id)   => api.delete(`/pedidos/${id}`),
};

export const servicoAPI = {
  getAll: () => api.get('/servicos'),
};

export default api;
