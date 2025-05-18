import axios from 'axios';

const API_URL = 'http://localhost:3001/api/auth';

export const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
  const response = await axios.post(`${API_URL}/signup`, {
    email,
    password,
    firstName,
    lastName
  });
  return response.data;
};

export const signIn = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/signin`, {
    email,
    password
  });
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};