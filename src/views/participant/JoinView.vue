<template>
  <!-- Exact Mentimeter dark bg -->
  <div class="min-h-screen menti-canvas flex flex-col items-center justify-center p-6">

    <!-- Logo -->
    <router-link to="/" class="flex items-center gap-2 mb-10">
      <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-glow-sm">
        <i class="fa-solid fa-bolt text-white fa-beat" style="--fa-beat-scale:1.15"></i>
      </div>
      <span class="text-white font-bold text-xl tracking-tight">Sharq Mentimeter</span>
    </router-link>

    <transition name="scale" appear>
      <div class="w-full max-w-sm">

        <!-- ── Find session ── -->
        <div v-if="!sessionInfo" class="bg-white rounded-2xl shadow-card-dark p-8">
          <!-- Header — mimics Mentimeter's join page -->
          <p class="text-gray-400 text-sm text-center mb-1">O'ting</p>
          <p class="text-gray-900 font-black text-2xl text-center mb-4">sharq.uz/join</p>
          <p class="text-gray-400 text-sm text-center mb-3">Kodni kiriting</p>

          <!-- Code input — big, bold, centered -->
          <input
            v-model="code"
            type="text"
            placeholder="_ _ _ _ _ _"
            maxlength="6"
            class="w-full text-center font-black uppercase tracking-[.35em] mb-3
                   px-4 py-4 rounded-xl border-2 border-gray-200 text-3xl text-gray-900
                   focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all"
            @keyup.enter="findSession"
          />

          <p v-if="errorMsg" class="text-red-500 text-xs text-center mb-3 flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-circle-exclamation"></i> {{ errorMsg }}
          </p>

          <button @click="findSession" :disabled="code.length < 4 || loading"
            class="w-full py-3.5 rounded-xl font-bold text-white text-base transition-all disabled:opacity-40"
            style="background:#6750a4;"
            :style="code.length >= 4 && !loading ? 'background:#6750a4;' : 'background:#d1d5db; color:#9ca3af;'">
            <i v-if="loading" class="fa-solid fa-circle-notch fa-spin mr-2"></i>
            {{ loading ? 'Qidirilmoqda...' : 'Davom etish' }}
          </button>

          <div class="mt-5 pt-5 border-t border-gray-100">
            <!-- QR alternative -->
            <div class="flex items-center gap-3 mb-4">
              <div class="flex-1 h-px bg-gray-100"></div>
              <span class="text-gray-300 text-xs">yoki QR koddan foydalaning</span>
              <div class="flex-1 h-px bg-gray-100"></div>
            </div>
            <div class="flex justify-center">
              <div class="w-20 h-20 bg-gray-900 rounded-xl flex items-center justify-center">
                <i class="fa-solid fa-qrcode text-white text-4xl"></i>
              </div>
            </div>
          </div>

          <p class="text-center text-gray-400 text-xs mt-5">
            Taqdimotchimisiz?
            <router-link to="/login" class="text-primary-600 font-semibold hover:underline ml-1">
              Kirish
            </router-link>
          </p>
        </div>

        <!-- ── Session found — enter name ── -->
        <div v-else class="bg-white rounded-2xl shadow-card-dark p-8">
          <div class="text-center mb-6">
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                 style="background:#f0fdf4;">
              <i class="fa-solid fa-circle-check text-green-500 text-2xl fa-bounce"></i>
            </div>
            <h2 class="text-xl font-bold text-gray-900 mb-1">{{ sessionInfo.title }}</h2>
            <p v-if="sessionInfo.description" class="text-gray-400 text-sm mb-3">
              {{ sessionInfo.description }}
            </p>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              style="background:#f0fdf4; color:#16a34a;">
              <i class="fa-solid fa-circle fa-beat" style="--fa-beat-scale:1.5; font-size:7px; color:#22c55e;"></i>
              Sessiya Jonli
            </span>
          </div>

          <div class="form-group mb-4">
            <label class="form-label">
              <i class="fa-solid fa-user text-gray-400 mr-1"></i> Ismingiz
            </label>
            <input v-model="participantName" type="text" placeholder="masalan, Aisha Karimova"
              class="form-input text-center font-semibold text-lg"
              maxlength="60" @keyup.enter="joinSession" />
          </div>

          <button @click="joinSession" :disabled="!participantName.trim()"
            class="w-full py-3.5 rounded-xl font-bold text-white text-base disabled:opacity-40 transition-all"
            style="background:#6750a4;">
            <i class="fa-solid fa-rocket mr-2 fa-shake" style="--fa-animation-duration:2s"></i>
            Hozir Qo'shilish
          </button>

          <button @click="sessionInfo = null; code = ''" class="w-full mt-2 py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
            <i class="fa-solid fa-arrow-left mr-1"></i> Orqaga
          </button>
        </div>

      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/composables/useApi';

const route = useRoute();
const router = useRouter();
const code = ref(route.params.code || '');
const participantName = ref('');
const sessionInfo = ref(null);
const loading = ref(false);
const errorMsg = ref('');

const findSession = async () => {
  if (!code.value.trim()) return;
  loading.value = true; errorMsg.value = '';
  try {
    const res = await api.get(`/sessions/join/${code.value.trim().toUpperCase()}`);
    sessionInfo.value = res.data.session;
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Sessiya topilmadi';
  } finally { loading.value = false; }
};

const joinSession = () => {
  if (!participantName.value.trim()) return;
  sessionStorage.setItem('participantName', participantName.value.trim());
  router.push(`/participate/${sessionInfo.value.code}`);
};

onMounted(() => { if (code.value) findSession(); });
</script>
