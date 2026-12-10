import axios from 'axios';

const apiOrigin = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')
  || (import.meta.env.DEV ? '' : 'https://bookmyshow-clone-sqm7.onrender.com');

const API = axios.create({
  baseURL: `${apiOrigin}/api`,
  timeout: 90_000,
});
const publicAPI = API.create();

// Render may return a gateway error or an HTML loading screen while the API wakes.
const retryDelays = [0, 3_000, 6_000, 12_000, 20_000, 25_000];

export async function readPublicList(request, signal) {
  for (const [index, delay] of retryDelays.entries()) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    signal.throwIfAborted();
    try {
      const { data } = await request({ signal, timeout: 12_000 });
      if (!Array.isArray(data)) throw new Error('Expected a list from the API');
      return data;
    } catch (error) {
      const status = error.response?.status;
      if (signal.aborted || (status && ![502, 503, 504].includes(status)) || index === retryDelays.length - 1) {
        throw error;
      }
    }
  }
}

API.interceptors.request.use(config => {
  const token = localStorage.getItem('bms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data),
  me: () => API.get('/auth/me'),
};

export const movieAPI = {
  getAll: (config) => publicAPI.get('/movies', config),
  getById: (id) => API.get(`/movies/${id}`),
  search: (title, config) => API.get('/movies/search', { ...config, params: { title } }),
  create: (data) => API.post('/movies', data),
  update: (id, data) => API.put(`/movies/${id}`, data),
  delete: (id) => API.delete(`/movies/${id}`),
};

export const showAPI = {
  getAll: () => API.get('/shows'),
  getById: (id) => API.get(`/shows/${id}`),
  getByMovie: (movieId, config) => publicAPI.get(`/shows/movie/${movieId}`, config),
  getByMovieAndCity: (movieId, city) => API.get(`/shows/movie/${movieId}/city/${city}`),
  recommendSeats: (showId, count) => API.get(`/shows/${showId}/recommend-seats?count=${count}`),
  create: (data) => API.post('/shows', data),
  delete: (id) => API.delete(`/shows/${id}`),
  updateTime: (id, startTime) => API.put(`/shows/${id}/time`, startTime, { headers: { 'Content-Type': 'application/json' } }),
};

export const bookingAPI = {
  create: (data) => API.post('/bookings', data),
  getById: (id) => API.get(`/bookings/${id}`),
  getByUser: (userId) => API.get(`/bookings/user/${userId}`),
  cancel: (id) => API.delete(`/bookings/${id}/cancel`),
};

export const cartAPI = {
  create: (data) => API.post('/cart', data),
  getById: (cartId) => API.get(`/cart/${cartId}`),
  getUserCarts: (userId) => API.get(`/cart/user/${userId}`),
  confirm: (cartId, paymentMethod) => API.post(`/cart/${cartId}/confirm?paymentMethod=${paymentMethod}`),
};

export const theaterAPI = {
  getAll: () => API.get('/theaters'),
  getById: (id) => API.get(`/theaters/${id}`),
  getByCity: (city) => API.get(`/theaters/city/${city}`),
  create: (data) => API.post('/theaters', data),
};

export const chatAPI = {
  start: () => API.post('/chat/start'),
  sendMessage: (data) => API.post('/chat/message', data),
  getSession: (sessionId) => API.get(`/chat/session/${sessionId}`),
};

export const screenAPI = {
  getByTheater: (theaterId) => API.get(`/screens/theater/${theaterId}`),
};

export default API;
