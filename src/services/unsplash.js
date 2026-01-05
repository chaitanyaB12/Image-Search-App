import axios from 'axios';

const API_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const BASE_URL = 'https://api.unsplash.com';

const unsplashApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Client-ID ${API_KEY}`,
  },
});

export const searchImages = async (query = 'nature', page = 1, perPage = 12) => {
  try {
    const response = await unsplashApi.get('/search/photos', {
      params: {
        query,
        page,
        per_page: perPage,
        orientation: 'landscape',
      },
    });
    return response.data.results || [];
  } catch (error) {
    console.error('Unsplash API Error:', error.message);
    throw error;
  }
};

export const getRandomImages = async (count = 12) => {
  try {
    const response = await unsplashApi.get('/photos/random', {
      params: {
        count,
        orientation: 'landscape',
      },
    });
    return Array.isArray(response.data) ? response.data : [response.data];
  } catch (error) {
    console.error('Unsplash Random Error:', error.message);
    throw error;
  }
};

export default unsplashApi;