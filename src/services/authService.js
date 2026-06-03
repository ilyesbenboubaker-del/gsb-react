import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'production'
    ? 'http://gsb.benboubaker.etu.lmdsio.com/api'
    : 'http://localhost:8000/api';
export const login = async (loginInput, password) => {
    const response = await axios.post(`${API_URL}/login`, {
        login: loginInput,
        pwd: password
    });
    if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
};

export const logout = () => {
    const token = getAuthToken();
    if (token) {
        axios.post(`${API_URL}/logout`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        }).catch(() => {});
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

export const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const getAuthToken = () => {
    return localStorage.getItem('token');
};
