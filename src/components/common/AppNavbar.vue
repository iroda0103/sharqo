<template>
  <header class="sticky top-0 z-40" style="background:#12121f; border-bottom:1px solid rgba(255,255,255,.07);">
    <div class="page-container h-16 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/dashboard" class="flex items-center gap-2.5">
        <div class="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shadow-glow">
          <i class="fa-solid fa-bolt text-white fa-beat" style="--fa-beat-scale:1.2"></i>
        </div>
        <span class="font-bold text-white text-lg hidden sm:block tracking-tight">
          Sharq <span style="color:#c4b5fd;">Mentimeter</span>
        </span>
      </router-link>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center gap-1">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to"
          class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
          style="color:rgba(255,255,255,.55);"
          active-class="!text-white"
          :style="$route.path.startsWith(item.to) ? 'background:rgba(255,255,255,.08); color:white;' : ''">
          <i :class="item.icon" class="text-base"></i>
          {{ item.label }}
        </router-link>
      </nav>

      <!-- Right side -->
      <div class="flex items-center gap-3">
        <router-link to="/sessions/create"
          class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold transition-all shadow-glow-sm">
          <i class="fa-solid fa-plus"></i>
          Yangi Sessiya
        </router-link>

        <!-- User dropdown -->
        <div class="relative" ref="dropdownRef">
          <button @click="menuOpen = !menuOpen"
            class="flex items-center gap-2 p-1.5 rounded-xl transition-all"
            style="hover:background:rgba(255,255,255,.08)">
            <div class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-bold">
              {{ userInitial }}
            </div>
            <i class="fa-solid fa-chevron-down text-white/40 text-xs hidden sm:block transition-transform"
               :class="menuOpen ? 'rotate-180' : ''"></i>
          </button>

          <!-- Dropdown -->
          <transition name="scale">
            <div v-if="menuOpen"
              class="absolute right-0 top-12 w-52 rounded-2xl shadow-xl py-2 z-50"
              style="background:#1e1e30; border:1px solid rgba(255,255,255,.1);">
              <div class="px-4 py-2" style="border-bottom:1px solid rgba(255,255,255,.07);">
                <p class="font-semibold text-white text-sm truncate">{{ authStore.user?.name }}</p>
                <p class="text-xs truncate" style="color:rgba(255,255,255,.4);">{{ authStore.user?.email }}</p>
              </div>
              <router-link to="/dashboard" @click="menuOpen = false"
                class="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                style="color:rgba(255,255,255,.7);" onmouseover="this.style.background='rgba(255,255,255,.06)'" onmouseout="this.style.background=''">
                <i class="fa-solid fa-gauge w-4 text-primary-400"></i> Boshqaruv paneli
              </router-link>
              <router-link to="/analytics" @click="menuOpen = false"
                class="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                style="color:rgba(255,255,255,.7);" onmouseover="this.style.background='rgba(255,255,255,.06)'" onmouseout="this.style.background=''">
                <i class="fa-solid fa-chart-line w-4 text-violet-400"></i> Tahlil
              </router-link>
              <div style="border-top:1px solid rgba(255,255,255,.07);" class="mt-1 pt-1">
                <button @click="logout"
                  class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10">
                  <i class="fa-solid fa-right-from-bracket w-4"></i> Chiqish
                </button>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { onClickOutside } from '@vueuse/core';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const menuOpen = ref(false);
const dropdownRef = ref(null);

onClickOutside(dropdownRef, () => { menuOpen.value = false; });

const userInitial = computed(() =>
  authStore.user?.name?.charAt(0)?.toUpperCase() || 'U'
);

const logout = () => {
  menuOpen.value = false;
  authStore.logout();
};

const navItems = [
  { to: '/dashboard', label: 'Boshqaruv paneli', icon: 'fa-solid fa-gauge' },
  { to: '/analytics', label: 'Tahlil', icon: 'fa-solid fa-chart-line' },
];
</script>
