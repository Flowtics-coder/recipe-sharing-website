import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = Bearer ${token};
  }

  return config;
});

export const getCollections = () => API.get('/collections');

export const createCollection = data =>
  API.post('/collections', data);

export const getCollection = id =>
  API.get(/collections/${id});

export const updateCollection = (id, data) =>
  API.put(/collections/${id}, data);

export const deleteCollection = id =>
  API.delete(/collections/${id});

export const toggleRecipe = (id, recipeId) =>
  API.post(/collections/${id}/recipes, { recipeId });

export const searchRecipes = params =>
  API.get('/search', { params });
