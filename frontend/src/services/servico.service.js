import axios from "axios";

const BASE = `${import.meta.env.VITE_API_URL}/servicos`;
const headers = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

const servicoService = {
  getAll: async (token) => {
    const res = await axios.get(BASE, headers(token));
    return res.data.data;
  },

  getById: async (id, token) => {
    const res = await axios.get(`${BASE}/${id}`, headers(token));
    return res.data.data;
  },
};

export default servicoService;