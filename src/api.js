import axios from 'axios';

const API_BASE = 'https://669b3f09276e45187d34eb4e.mockapi.io/api/v1';

export const fetchCountries = () => axios.get(`${API_BASE}/country`).then(r => r.data);
export const fetchEmployees = () => axios.get(`${API_BASE}/employee`).then(r => r.data);
export const fetchEmployeeById = (id) => axios.get(`${API_BASE}/employee/${id}`).then(r => r.data);
export const createEmployee = (payload) => axios.post(`${API_BASE}/employee`, payload).then(r => r.data);
export const updateEmployee = (id, payload) => axios.put(`${API_BASE}/employee/${id}`, payload).then(r => r.data);
export const deleteEmployee = (id) => axios.delete(`${API_BASE}/employee/${id}`).then(r => r.data);
