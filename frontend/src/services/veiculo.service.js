import axios from "axios";

const BASE = `${import.meta.env.VITE_API_URL}/veiculos`;
const headers = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

const veiculoService = {
  getAll: async (token) => {
    const res = await axios.get(BASE, headers(token));
    return res.data.data;
  },

  getById: async (id, token) => {
    const res = await axios.get(`${BASE}/${id}`, headers(token));
    return res.data.data;
  },
  create: async (payload, token) => {
    const res = await axios.post(BASE, payload, headers(token));
    return res.data.data;
  },

  update: async (id, payload, token) => {
    const res = await axios.put(`${BASE}/${id}`, payload, headers(token));
    return res.data.data;
  },

  delete: async (id, token) => {
    await axios.delete(`${BASE}/${id}`, headers(token));
  },
};

export default veiculoService;