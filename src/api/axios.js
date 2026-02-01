import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

// AUTH
export async function register(name, email, password) {
  const res = await axios.post(`${API_URL}/register`, { name, email, password });
  return res.data;
}

export async function login(email, password) {
  const res = await axios.post(`${API_URL}/login-jwt`, { email, password });
  return res.data;
}

// PRODUCTS
export async function getProducts() {
  const res = await axios.get(`${API_URL}/barang`);
  return res.data;
}

export async function getProductById(id) {
  const res = await axios.get(`${API_URL}/barang/${id}`);
  return res.data;
}

export async function create(data) {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API_URL}/barang`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function update(id, data) {  // <-- nama sesuai pemanggilan React
  const token = localStorage.getItem("token");
  const res = await axios.put(`${API_URL}/barang/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function destroy(id) {  // <-- nama sesuai pemanggilan React
  const token = localStorage.getItem("token");
  const res = await axios.delete(`${API_URL}/barang/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

// SEND EMAIL
export async function sendEmail(data) {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API_URL}/send-email`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}