import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

class AuthService {
  async login(email, password) {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.message ?? "Erro na ligação ao servidor.";
      throw new Error(msg);
    }
  }

  async register(nome, email, password, telefone) {
    try {
      const res = await axios.post(`${API_URL}/auth/register`, {
        nome,
        email,
        password,
        telefone,
      });
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.message ?? "Erro na ligação ao servidor.";
      throw new Error(msg);
    }
  }
}

export default new AuthService();