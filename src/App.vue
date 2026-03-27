<template>
  <div id="app" class="min-h-screen">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

onMounted(async () => {
  // Verify token and refresh user data on app load
  if (authStore.token) {
    await authStore.fetchMe();
  }
});
</script>
