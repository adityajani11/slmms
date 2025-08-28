export const apiPath = (parts) => {
  // example: apiPath(['auth','login']) -> /api/auth/login
  return '/api/' + parts.join('/');
};
