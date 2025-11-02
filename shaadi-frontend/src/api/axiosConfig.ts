export const authFetch = async (url: string, options = {}) => {
  const token = localStorage.getItem('token');

  return fetch(url, {
    ...options,
    headers: {
      ...(options as any).headers,
      Authorization: `Bearer ${token}`,
    },
  });
};
