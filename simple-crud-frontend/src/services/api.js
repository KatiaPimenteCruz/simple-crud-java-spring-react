import axios from 'axios';

const serverPort = 8082;
const serverBaseUrl = "http://localhost";

const api = axios.create({
  baseURL: `${serverBaseUrl}:${serverPort}`
});

export default api;