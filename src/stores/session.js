import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '@/composables/useApi';
import { toast } from 'vue3-toastify';

export const useSessionStore = defineStore('session', () => {
  // State
  const sessions = ref([]);
  const currentSession = ref(null);
  const loading = ref(false);
  const error = ref(null);

  // Getters
  const activeSessions = computed(() =>
    sessions.value.filter((s) => s.status === 'active')
  );

  const draftSessions = computed(() =>
    sessions.value.filter((s) => s.status === 'draft')
  );

  // ── Actions ──────────────────────────────────────

  const fetchSessions = async () => {
    loading.value = true;
    try {
      const res = await api.get('/sessions');
      sessions.value = res.data.sessions;
    } catch (err) {
      error.value = err.response?.data?.message;
      toast.error('Failed to load sessions');
    } finally {
      loading.value = false;
    }
  };

  const fetchSession = async (id) => {
    loading.value = true;
    try {
      const res = await api.get(`/sessions/${id}`);
      currentSession.value = res.data.session;
      return res.data.session;
    } catch (err) {
      error.value = err.response?.data?.message;
      toast.error('Session not found');
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createSession = async (data) => {
    loading.value = true;
    try {
      const res = await api.post('/sessions', data);
      sessions.value.unshift(res.data.session);
      toast.success('Session created!');
      return res.data.session;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create session');
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateSession = async (id, data) => {
    try {
      const res = await api.put(`/sessions/${id}`, data);
      const idx = sessions.value.findIndex((s) => s._id === id);
      if (idx !== -1) sessions.value[idx] = res.data.session;
      if (currentSession.value?._id === id) currentSession.value = res.data.session;
      return res.data.session;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update session');
      throw err;
    }
  };

  const deleteSession = async (id) => {
    try {
      await api.delete(`/sessions/${id}`);
      sessions.value = sessions.value.filter((s) => s._id !== id);
      toast.success('Session deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete session');
      throw err;
    }
  };

  const addQuestion = async (sessionId, questionData) => {
    try {
      const res = await api.post(`/sessions/${sessionId}/questions`, questionData);
      if (currentSession.value?._id === sessionId) {
        currentSession.value.questions.push(res.data.question);
      }
      return res.data.question;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add question');
      throw err;
    }
  };

  const updateQuestion = async (questionId, data) => {
    try {
      const res = await api.put(`/questions/${questionId}`, data);
      if (currentSession.value) {
        const idx = currentSession.value.questions.findIndex(
          (q) => q._id === questionId
        );
        if (idx !== -1) currentSession.value.questions[idx] = res.data.question;
      }
      return res.data.question;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update question');
      throw err;
    }
  };

  const deleteQuestion = async (questionId) => {
    try {
      await api.delete(`/questions/${questionId}`);
      if (currentSession.value) {
        currentSession.value.questions = currentSession.value.questions.filter(
          (q) => q._id !== questionId
        );
      }
      toast.success('Question deleted');
    } catch (err) {
      toast.error('Failed to delete question');
      throw err;
    }
  };

  const getResults = async (sessionId) => {
    try {
      const res = await api.get(`/sessions/${sessionId}/results`);
      return res.data;
    } catch (err) {
      toast.error('Failed to load results');
      throw err;
    }
  };

  const launchSession = async (id) => {
    try {
      const res = await api.put(`/sessions/${id}`, { status: 'active' });
      const idx = sessions.value.findIndex((s) => s._id === id);
      if (idx !== -1) sessions.value[idx] = res.data.session;
      toast.success('Session launched!');
      return res.data.session;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to launch session');
      throw err;
    }
  };

  const endSession = async (id) => {
    try {
      const res = await api.put(`/sessions/${id}`, { status: 'ended' });
      const idx = sessions.value.findIndex((s) => s._id === id);
      if (idx !== -1) sessions.value[idx] = res.data.session;
      toast.success('Session ended');
      return res.data.session;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to end session');
      throw err;
    }
  };

  const getAnalytics = async () => {
    try {
      const res = await api.get('/sessions/analytics');
      return res.data.analytics;
    } catch (err) {
      toast.error('Failed to load analytics');
      throw err;
    }
  };

  return {
    sessions,
    currentSession,
    loading,
    error,
    activeSessions,
    draftSessions,
    fetchSessions,
    fetchSession,
    createSession,
    updateSession,
    deleteSession,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    getResults,
    getAnalytics,
    launchSession,
    endSession,
  };
});
