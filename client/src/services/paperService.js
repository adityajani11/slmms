import api from './api';

export const createPaper = (payload) => api.post('/paper-create', payload).then(r => r.data);
export const listPapers = () => api.get('/paper-list').then(r => r.data);
export const getPaper = (id) => api.get(`/paper-detail/${id}`).then(r => r.data);
