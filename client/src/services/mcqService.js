import api from './api';

export const createMCQ = (payload) => api.post('/mcq-create', payload).then(r => r.data);
export const listMCQ = (params) => api.get('/mcq-list', { params }).then(r => r.data);
export const updateMCQ = (id, payload) => api.put(`/mcq-update/${id}`, payload).then(r => r.data);
export const deleteMCQ = (id) => api.delete(`/mcq-delete/${id}`).then(r => r.data);
