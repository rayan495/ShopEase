const BASE_URL = "http://localhost:5000";

const getToken = () => localStorage.getItem("token");

const getRequest = async (url, auth = false) => {
  const headers = auth ? { Authorization: `Bearer ${getToken()}` } : {};
  const res = await fetch(BASE_URL + url, { headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

const postRequest = async (url, body, auth = false) => {
  const headers = {
    "Content-Type": "application/json",
    ...(auth && { Authorization: `Bearer ${getToken()}` }),
  };
  const res = await fetch(BASE_URL + url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

const putRequest = async (url, body, auth = false) => {
  const headers = {
    "Content-Type": "application/json",
    ...(auth && { Authorization: `Bearer ${getToken()}` }),
  };
  const res = await fetch(BASE_URL + url, {
    method: "PUT",
    headers,
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

const deleteRequest = async (url, auth = false) => {
  const headers = auth ? { Authorization: `Bearer ${getToken()}` } : {};
  const res = await fetch(BASE_URL + url, {
    method: "DELETE",
    headers,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const loginUser = (body) => postRequest("/user/login", body);
export const signupUser = (body) => postRequest("/user/signup", body);
export const getProducts = () => getRequest("/admin/products");
export const getCart = () => getRequest("/user/cart", true);
export const addToCart = (productId) =>
  postRequest(`/user/cart/${productId}`, {}, true);
export const removeFromCart = (productId) =>
  deleteRequest(`/user/cart/${productId}`, true);
export const placeOrder = () => postRequest("/user/orders", {}, true);
export const getOrders = () => getRequest("/user/orders", true);

export const addProduct = (body) => postRequest("/admin/product", body, true);
export const updateProduct = (id, body) =>
  putRequest(`/admin/product/${id}`, body, true);
export const deleteProduct = (id) =>
  deleteRequest(`/admin/product/${id}`, true);
