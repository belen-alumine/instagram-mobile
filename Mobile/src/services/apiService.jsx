import { api } from "./constants.jsx";
import storageService from "./storageService.jsx";

const authorizedRequest = async (method, url, data = null) => {
  const token = await storageService.getToken();
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const config = { method, url, headers };
  if (data != null) config.data = data;
  const response = await api(config);
  return response.data;
};

// Auth
export const loginRequest = async (data) => {
  const response = await api.post("/login", data);
  const token = response.headers["authorization"];
  return { ...response.data, token };
};

export const registerRequest = async (data) => {
  const response = await api.post("/register", data);
  const token = response.headers["authorization"];
  return { ...response.data, token };
}

export const getUserById = async (userId) => {
    const token = await storageService.getToken();
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
    const response = await api.get(`/user/${userId}`, config);
    return response.data;
};

export const getCurrentUser = async () => {
  const token = await storageService.getToken();
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await api.get("/user", config);
  return { ...response.data, token };
};

// Posts
export const getPost = (id) => authorizedRequest("get", `/posts/${id}`);
export const createPost = (data) => authorizedRequest("post", "/posts", data);
export const updatePost = (id, data) => authorizedRequest("put", `/posts/${id}`, data);
export const deletePost = (id) => authorizedRequest("delete", `/posts/${id}`);
export const likePost = (id) => authorizedRequest("put", `/posts/${id}/like`);
export const commentPost = (id, body) => authorizedRequest("post", `/posts/${id}/comment`, {body} );
// Users
export const followUser = (id) => authorizedRequest("put", `/users/${id}/follow`);
export const profileUser = (id) => authorizedRequest("get", `/user/${id}`);

// Search
export const doSearch = (query) =>
  authorizedRequest("get", `/search?query=${encodeURIComponent(query)}`);
