import axios from 'axios';

// Use localhost so cookie domain matches frontend dev host and SameSite rules work across ports
const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  withCredentials: true
});

export default api;
