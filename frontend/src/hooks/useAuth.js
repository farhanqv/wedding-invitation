import { useMutation } from '@tanstack/react-query';
import { register, login, logout as apiLogout } from '../api/authApi';
import { useNavigate } from 'react-router-dom';

export const useRegister = () => {
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      navigate('/login');
    },
  });
};

export const useLogin = () => {
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: login,
    onSuccess: () => {
      navigate('/');
    },
  });
};

export const useLogout = () => {
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: async () => {
      apiLogout();
    },
    onSuccess: () => {
      navigate('/login');
    },
  });
};

// Check if user is authenticated
export const useIsAuthenticated = () => {
  return !!localStorage.getItem('accessToken');
};