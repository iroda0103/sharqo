import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '@/composables/useApi';
import { toast } from 'vue3-toastify';
import router from '@/router';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(JSON.parse(localStorage.getItem('user')) || null);
  const token = ref(localStorage.getItem('token') || null);
  const loading = ref(false);

  // Getters
  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === 'admin');
  const isPresenter = computed(
    () => user.value?.role === 'presenter' || user.value?.role === 'admin'
  );

  // Actions
  const setAuth = (userData, tokenValue) => {
    user.value = userData;
    token.value = tokenValue;
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', tokenValue);
  };

  const clearAuth = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const login = async (email, password) => {
    loading.value = true;
    try {
      const res = await api.post('/auth/login', { email, password });
      setAuth(res.data.user, res.data.token);
      toast.success(`Welcome back, ${res.data.user.name}!`);
      const redirect = router.currentRoute.value.query.redirect || '/dashboard';
      router.push(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const register = async (name, email, password) => {
    loading.value = true;
    try {
      const res = await api.post('/auth/register', { name, email, password });
      setAuth(res.data.user, res.data.token);
      toast.success('Account created successfully!');
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    clearAuth();
    router.push('/login');
    toast.success('Logged out successfully');
  };

  const fetchMe = async () => {
    if (!token.value) return;
    try {
      const res = await api.get('/auth/me');
      user.value = res.data.user;
      localStorage.setItem('user', JSON.stringify(res.data.user));
    } catch {
      clearAuth();
    }
  };

  return { user, token, loading, isAuthenticated, isAdmin, isPresenter, login, register, logout, fetchMe };
});
