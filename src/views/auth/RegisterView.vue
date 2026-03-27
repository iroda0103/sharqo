<template>
  <div class="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
    <div class="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8">
      <router-link to="/" class="flex items-center gap-2 mb-8">
        <div class="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <span class="text-xl font-bold gradient-text">Sharq Mentimeter</span>
      </router-link>

      <h2 class="text-3xl font-bold text-gray-900 mb-2">Hisob yaratish</h2>
      <p class="text-gray-500 mb-8">
        Hisobingiz bormi?
        <router-link to="/login" class="text-primary-600 font-semibold hover:underline">Kirish</router-link>
      </p>

      <form @submit.prevent="handleRegister" class="space-y-5">
        <div class="form-group">
          <label class="form-label">To'liq ism</label>
          <input v-model="form.name" type="text" placeholder="Dr. Alisher Karimov"
            class="form-input" required />
        </div>

        <div class="form-group">
          <label class="form-label">Email manzil</label>
          <input v-model="form.email" type="email" placeholder="you@sharq.uz"
            class="form-input" required />
        </div>

        <div class="form-group">
          <label class="form-label">Parol</label>
          <div class="relative">
            <input v-model="form.password" :type="showPassword ? 'text' : 'password'"
              placeholder="Kamida 6 ta belgi" class="form-input pr-12" required minlength="6" />
            <button type="button" @click="showPassword = !showPassword"
              class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59" />
              </svg>
            </button>
          </div>
          <!-- Password strength -->
          <div class="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300"
              :class="strengthClass" :style="{ width: strengthWidth }"></div>
          </div>
          <p class="text-xs text-gray-400 mt-1">{{ strengthLabel }}</p>
        </div>

        <div class="form-group">
          <label class="form-label">Rol</label>
          <select v-model="form.role" class="form-input">
            <option value="presenter">Taqdimotchi / O'qituvchi</option>
            <option value="admin">Administrator</option>
          </select>
        </div>

        <button type="submit" :disabled="authStore.loading" class="btn-primary w-full btn-lg">
          <svg v-if="authStore.loading" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {{ authStore.loading ? 'Hisob yaratilmoqda...' : 'Hisob yaratish' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const showPassword = ref(false);
const form = reactive({ name: '', email: '', password: '', role: 'presenter' });

const strengthScore = computed(() => {
  const p = form.password;
  if (!p) return 0;
  let score = 0;
  if (p.length >= 6) score++;
  if (p.length >= 10) score++;
  if (/[A-Z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  return score;
});

const strengthWidth = computed(() => `${(strengthScore.value / 5) * 100}%`);
const strengthClass = computed(() => {
  if (strengthScore.value <= 1) return 'bg-red-400';
  if (strengthScore.value <= 3) return 'bg-yellow-400';
  return 'bg-green-400';
});
const strengthLabel = computed(() => {
  if (!form.password) return '';
  if (strengthScore.value <= 1) return 'Zaif parol';
  if (strengthScore.value <= 3) return 'O\'rtacha parol';
  return 'Kuchli parol';
});

const handleRegister = async () => {
  await authStore.register(form.name, form.email, form.password);
};
</script>
