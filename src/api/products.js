import formatQuery from "@/helpers/queryFormatter";
import api from ".";
import axios from "axios";
import config from "@/config/config";

// Fail-safe: If config.apiUrl is missing, it defaults to a string so it doesn't crash
const baseURL = config?.apiUrl || "https://mern-20251103-api.vercel.app";

export const getProducts = async (searchParams) => {
  const query = formatQuery(searchParams);
  // Using the cleaned baseURL
  const response = await axios.get(`${baseURL}/api/products?${query}`);
  return response.data;
};

export const addProduct = async (data) => {
  const response = await api.post(`/api/products`, data);
  return response.data;
};

export const getProductById = async (id) => {
  // Added a check to ensure ID exists before calling
  if (!id) throw new Error("Product ID is required");
  const response = await axios.get(`${baseURL}/api/products/${id}`);
  return response.data;
};

export const updateProduct = async (id, data) => {
  const response = await api.put(`/api/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/api/products/${id}`);
  return response.data;
};

export const getProductBrands = async () => {
  const response = await axios.get(`${baseURL}/api/products/brands`);
  return response.data;
};

export const getProductCategories = async () => {
  const response = await axios.get(`${baseURL}/api/products/categories`);
  return response.data;
};

export const getTotalCount = async () => {
  const response = await axios.get(`${baseURL}/api/products/total`);
  return response.data;
};