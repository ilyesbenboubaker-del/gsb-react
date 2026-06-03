import axios from 'axios';
import { getAuthToken } from './authService';

const API_URL = process.env.NODE_ENV === 'production'
    ? 'http://gsb.benboubaker.etu.lmdsio.com/api'
    : 'http://localhost:8000/api';
const authHeader = () => ({
    headers: { Authorization: `Bearer ${getAuthToken()}` }
});

export const getOffres = async (idRapport) => {
    const response = await axios.get(`${API_URL}/offrir/${idRapport}`, authHeader());
    return response.data;
};

export const getMedicaments = async () => {
    const response = await axios.get(`${API_URL}/medicaments`, authHeader());
    return response.data;
};

export const saveOffrir = async (idMedicament, idRapport, qteOfferte) => {
    const response = await axios.post(`${API_URL}/offrir`, {
        id_medicament: idMedicament,
        id_rapport: idRapport,
        qte_offerte: qteOfferte
    }, authHeader());
    return response.data;
};

export const deleteOffrir = async (idRapport, idMedicament) => {
    const response = await axios.delete(
        `${API_URL}/offrir/${idRapport}/${idMedicament}`,
        authHeader()
    );
    return response.data;
};
