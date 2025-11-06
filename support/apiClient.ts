import axios, { AxiosResponse } from 'axios';

const BASE_URL = process.env.API_BASE_URL || 'https://api.demoblaze.com';
let authToken = process.env.AUTH_TOKEN || ''; // use environment variable strategy

// helper to include headers dynamically
const getHeaders = (token: string = authToken) => ({
  headers: {
    Authorization: token ? `Bearer ${token}` : '',
    'Content-Type': 'application/json',
  },
});

// ========== API functions ==========

export const getProducts = async (): Promise<AxiosResponse> => {
  return axios.get(`${BASE_URL}/products`, getHeaders());
};

export const getProductsByCategory = async (category: string): Promise<AxiosResponse> => {
  return axios.get(`${BASE_URL}/products?category=${category}`, getHeaders());
};

export const addProductToCart = async (
  productId: number,
  token: string = authToken
): Promise<AxiosResponse> => {
  return axios.post(`${BASE_URL}/cart`, { productId, quantity: 1 }, getHeaders(token));
};

export const checkout = async (token: string = authToken): Promise<AxiosResponse> => {
  return axios.post(`${BASE_URL}/checkout`, {}, getHeaders(token));
};
