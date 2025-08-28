export const register = (payload) => api.post('/register', payload).then(r => r.data);
