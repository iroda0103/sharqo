<template>
  <div class="min-h-screen bg-gradient-hero flex">
    <!-- Left panel -->
    <div class="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 text-white">
      <div class="max-w-md">
        <router-link to="/" class="flex items-center gap-3 mb-12">
          <div class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <i class="fa-solid fa-bolt text-2xl fa-beat" style="--fa-beat-scale:1.2"></i>
          </div>
          <span class="text-2xl font-bold">Sharq Mentimeter</span>
        </router-link>

        <h1 class="text-5xl font-black mb-6 leading-tight">
          Qaytib<br />Keldingiz!
          <i class="fa-solid fa-hand-wave text-yellow-300 ml-2 fa-shake" style="--fa-animation-duration:2s"></i>
        </h1>
        <p class="text-white/70 text-lg mb-10">
          Qiziqarli interaktiv sessiyalar yarating va talabalaringiz bilan real vaqtda muloqot qiling.
        </p>

        <div class="space-y-4">
          <div v-for="f in featureList" :key="f.text"
            class="flex items-center gap-3 text-white/80">
            <div class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <i :class="f.icon" class="text-sm text-white/90"></i>
            </div>
            <span>{{ f.text }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right panel: form -->
    <div class="flex-1 flex items-center justify-center p-6 lg:p-12 bg-white lg:rounded-l-3xl">
      <div class="w-full max-w-md">
        <!-- Mobile logo -->
        <router-link to="/" class="flex items-center gap-2 mb-8 lg:hidden">
          <div class="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
            <i class="fa-solid fa-bolt text-white text-lg"></i>
          </div>
          <span class="text-xl font-bold gradient-text">Sharq Mentimeter</span>
        </router-link>

        <h2 class="text-3xl font-bold text-gray-900 mb-2">Kirish</h2>
        <p class="text-gray-500 mb-8">
          Hisobingiz yo'qmi?
          <router-link to="/register" class="text-primary-600 font-semibold hover:underline">
            Ro'yxatdan o'ting
          </router-link>
        </p>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div class="form-group">
            <label class="form-label">
              <i class="fa-solid fa-envelope text-gray-400 mr-1"></i> Email manzil
            </label>
            <input v-model="form.email" type="email" placeholder="you@sharq.uz"
              class="form-input" required autocomplete="email" />
          </div>

          <div class="form-group">
            <label class="form-label">
              <i class="fa-solid fa-lock text-gray-400 mr-1"></i> Parol
            </label>
            <div class="relative">
              <input v-model="form.password" :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••" class="form-input pr-12" required />
              <button type="button" @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </button>
            </div>
          </div>

          <button type="submit" :disabled="authStore.loading" class="btn-primary w-full btn-lg">
            <i v-if="authStore.loading" class="fa-solid fa-circle-notch fa-spin"></i>
            <i v-else class="fa-solid fa-right-to-bracket"></i>
            {{ authStore.loading ? 'Kirilmoqda...' : 'Kirish' }}
          </button>
        </form>

        <div class="my-6 flex items-center gap-4">
          <div class="flex-1 h-px bg-gray-200"></div>
          <span class="text-gray-400 text-sm">yoki</span>
          <div class="flex-1 h-px bg-gray-200"></div>
        </div>

        <router-link to="/join" class="btn-secondary w-full btn-lg justify-center block text-center">
          <i class="fa-solid fa-right-to-bracket mr-2"></i>Ishtirokchi sifatida qo'shilish
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const showPassword = ref(false);
const form = reactive({ email: '', password: '' });
const handleLogin = async () => { await authStore.login(form.email, form.password); };

const featureList = [
  { icon: 'fa-solid fa-chart-bar', text: 'Real vaqtda so\'rovnomalar va viktorinalar' },
  { icon: 'fa-solid fa-chart-pie', text: 'Jonli natijalar grafiklar' },
  { icon: 'fa-solid fa-qrcode', text: 'QR kod orqali sessiyaga qo\'shilish' },
  { icon: 'fa-solid fa-file-export', text: 'Batafsil tahlil va eksport' },
];
</script>
