import axios from "axios";

const BASE = `${import.meta.env.VITE_API_URL}/utilizadores`;
const headers = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

const userService = {
  getById: async (id, token) => {
    const res = await axios.get(`${BASE}/${id}`, headers(token));
    return res.data.data;
  },

  update: async (id, payload, token) => {
    const res = await axios.put(`${BASE}/${id}`, payload, headers(token));
    return res.data.data;
  },
};

export default userService;