import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes = [
  // ── Public routes ─────────────────────────────
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { guestOnly: false },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/RegisterView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/join',
    name: 'join',
    component: () => import('@/views/participant/JoinView.vue'),
  },
  {
    path: '/join/:code',
    name: 'join-with-code',
    component: () => import('@/views/participant/JoinView.vue'),
  },
  {
    path: '/participate/:code',
    name: 'participate',
    component: () => import('@/views/participant/ParticipantView.vue'),
  },

  // ── Protected presenter routes ─────────────────
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/presenter/DashboardView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/sessions/create',
    name: 'create-session',
    component: () => import('@/views/presenter/CreateSessionView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/sessions/:id/edit',
    name: 'edit-session',
    component: () => import('@/views/presenter/CreateSessionView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/sessions/:id/live',
    name: 'live-session',
    component: () => import('@/views/presenter/LiveSessionView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/sessions/:id/results',
    name: 'results',
    component: () => import('@/views/presenter/ResultsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/analytics',
    name: 'analytics',
    component: () => import('@/views/presenter/AnalyticsView.vue'),
    meta: { requiresAuth: true },
  },

  // ── 404 ──────────────────────────────────────
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    return { top: 0 };
  },
});

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const isAuthenticated = authStore.isAuthenticated;

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } });
  } else if (to.meta.guestOnly && isAuthenticated) {
    next({ name: 'dashboard' });
  } else {
    next();
  }
});

export default router;
