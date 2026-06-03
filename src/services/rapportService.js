import axios from 'axios';
import { getAuthToken } from './authService';

const API_URL = process.env.NODE_ENV === 'production'
    ? 'http://gsb.benboubaker.etu.lmdsio.com/api'
    : 'http://localhost:8000/api';
const authHeader = () => ({
    headers: { Authorization: `Bearer ${getAuthToken()}` }
});

export const getRapports = async () => {
    const response = await axios.get(`${API_URL}/rapports`, authHeader());
    return response.data;
};

export const getRapport = async (id) => {
    const response = await axios.get(`${API_URL}/rapports/${id}`, authHeader());
    return response.data;
};

export const getPraticiens = async () => {
    const response = await axios.get(`${API_URL}/praticiens`, authHeader());
    return response.data;
};

export const createRapport = async (data) => {
    const response = await axios.post(`${API_URL}/rapports`, data, authHeader());
    return response.data;
};

export const updateRapport = async (id, data) => {
    const response = await axios.put(`${API_URL}/rapports/${id}`, data, authHeader());
    return response.data;
};

export const deleteRapport = async (id) => {
    const response = await axios.delete(`${API_URL}/rapports/${id}`, authHeader());
    return response.data;
};
