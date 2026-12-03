import axios from 'axios';

const API_URL = 'http://localhost:5000/api/recipes';

export const fetchRecipes = () => axios.get(API_URL);
export const fetchRecipeById = (id) => axios.get(`${API_URL}/${id}`);
export const createRecipe = (data, token) =>
  axios.post(API_URL, data, token ? { headers: { Authorization: `Bearer ${token}` } } : {});
export const updateRecipe = (id, data, token) =>
  axios.put(`${API_URL}/${id}`, data, token ? { headers: { Authorization: `Bearer ${token}` } } : {});
export const deleteRecipe = (id, token) =>
  axios.delete(`${API_URL}/${id}`, token ? { headers: { Authorization: `Bearer ${token}` } } : {});