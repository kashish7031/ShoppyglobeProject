import axios from 'axios';
const BASE = 'https://dummyjson.com';

export const fetchProducts = () => axios.get(`${BASE}/products`);
export const fetchProductById = (id) => axios.get(`${BASE}/products/${id}`);
