// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'https://plumassignment.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const registerMember = async (memberData) => {
  const response = await api.post('/api/v1/members/register', memberData);
  return response.data;
};

export const uploadDocuments = async (formData) => {
  const response = await axios.post(
    `${API_BASE_URL}/api/v1/claims/upload`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data;
};

export const getClaimResult = async (claimId) => {
  const response = await api.get(`/api/v1/claims/${claimId}/result`);
  return response.data;
};

export const getMemberStats = async (memberId) => {
  const response = await api.get(`/api/v1/members/${memberId}/stats`);
  return response.data;
};

export const getAllClaims = async (limit = 50, offset = 0, decision = null) => {
  let url = `/api/v1/claims/all?limit=${limit}&offset=${offset}`;
  if (decision) {
    url += `&decision=${decision}`;
  }
  const response = await api.get(url);
  return response.data;
};

export default api;