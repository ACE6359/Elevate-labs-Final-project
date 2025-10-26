import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api/review";

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("language", "python");
  const res = await axios.post(`${API_BASE}/file`, formData, {
    headers: {'Content-Type': 'multipart/form-data'}
  });
  return res.data;
};

export const reviewText = async (text) => {
  const formData = new FormData();
  formData.append("code_text", text);
  formData.append("language", "python");
  const res = await axios.post(`${API_BASE}/text`, formData);
  return res.data;
};
