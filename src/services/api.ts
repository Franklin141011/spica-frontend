import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Toma la URL desde .env
});

api.defaults.withCredentials = true; // Para que las cookies se envíen en las peticiones

export default api;
