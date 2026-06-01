import axios from "axios";

const BASE = `${import.meta.env.VITE_API_URL}/pedido-servico`;
const headers = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

const pedidoServicoService = {
  create: async (payload, token) => {
    const res = await axios.post(BASE, payload, headers(token));
    return res.data.data;
  },

  getAll: async (token) => {
    const res = await axios.get(BASE, headers(token));
    return res.data.data;
  },

  delete: async (id, token) => {
    await axios.delete(`${BASE}/${id}`, headers(token));
  },
};

export default pedidoServicoService;