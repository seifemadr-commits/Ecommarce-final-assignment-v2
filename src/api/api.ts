import axios from "axios";
import { safeStorage } from "../lib/safeStorage";

export const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

const api = axios.create({ baseURL: BASE_URL, paramsSerializer: { indexes: null } });

api.interceptors.request.use((config) => {
  const token = safeStorage.getItem("userToken");
  if (token) config.headers.token = token;
  return config;
});

export function errorText(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.errors?.msg ||
    error?.message ||
    "Something went wrong"
  );
}

export const authApi = {
  signup: (data) => api.post("/auth/signup", data),
  signin: (data) => api.post("/auth/signin", data),
  forgotPassword: (email) => api.post("/auth/forgotPasswords", { email }),
  verifyCode: (resetCode) => api.post("/auth/verifyResetCode", { resetCode }),
  resetPassword: (data) => api.put("/auth/resetPassword", data),
  verifyToken: () => api.get("/auth/verifyToken"),
  changePassword: (data) => api.put("/users/changeMyPassword", data),
  updateMe: (data) => api.put("/users/updateMe/", data),
};

export const productApi = {
  list: (params) => api.get("/products", { params }),
  one: (id) => api.get(`/products/${id}`),
};

export const categoryApi = {
  list: () => api.get("/categories"),
  one: (id) => api.get(`/categories/${id}`),
  subcategories: (id) => api.get(`/categories/${id}/subcategories`),
  allSubcategories: () => api.get("/subcategories", { params: { limit: 100 } }),
  subcategory: (id) => api.get(`/subcategories/${id}`),
};

export const brandApi = {
  list: () => api.get("/brands", { params: { limit: 100 } }),
  one: (id) => api.get(`/brands/${id}`),
};

export const cartApi = {
  get: () => api.get("/cart"),
  add: (productId) => api.post("/cart", { productId }),
  update: (productId, count) => api.put(`/cart/${productId}`, { count }),
  remove: (productId) => api.delete(`/cart/${productId}`),
  clear: () => api.delete("/cart"),
};

export const wishlistApi = {
  get: () => api.get("/wishlist"),
  add: (productId) => api.post("/wishlist", { productId }),
  remove: (productId) => api.delete(`/wishlist/${productId}`),
};

export const addressApi = {
  list: () => api.get("/addresses"),
  add: (data) => api.post("/addresses", data),
  remove: (id) => api.delete(`/addresses/${id}`),
};

export const orderApi = {
  cash: (cartId, shippingAddress) => api.post(`/orders/${cartId}`, { shippingAddress }),
  online: (cartId, shippingAddress) =>
    api.post(`/orders/checkout-session/${cartId}`, { shippingAddress }, { params: { url: window.location.origin } }),
  userOrders: (userId) => api.get(`/orders/user/${userId}`),
};

export default api;
