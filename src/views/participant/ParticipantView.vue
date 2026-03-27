<template>
  <!-- Dark Mentimeter canvas background for participants too -->
  <div class="min-h-screen flex flex-col" style="background:#0d0d1a;">

    <!-- ── Header ── -->
    <header class="px-5 py-3 flex items-center justify-between border-b flex-shrink-0"
            style="background:#12121f; border-color:rgba(255,255,255,.06);">
      <div class="flex items-center gap-2">
        <div class="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
          <i class="fa-solid fa-bolt text-white text-xs fa-beat" style="--fa-beat-scale:1.15"></i>
        </div>
        <span class="text-white/80 font-semibold text-sm">Sharq Mentimeter</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
             style="background:rgba(255,255,255,.06); color:rgba(255,255,255,.6);">
          <i class="fa-solid fa-user" style="font-size:10px;"></i>
          {{ participantName }}
        </div>
        <div v-if="sessionTitle"
          class="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
          style="background:rgba(255,255,255,.06); color:rgba(255,255,255,.6);">
          <i class="fa-solid fa-presentation-screen" style="font-size:10px;"></i>
          {{ sessionTitle }}
        </div>
      </div>
    </header>

    <!-- ── Main ── -->
    <main class="flex-1 flex items-center justify-center p-6">

      <!-- Connecting -->
      <div v-if="state === 'connecting'" class="text-center">
        <i class="fa-solid fa-circle-notch fa-spin text-4xl mb-4 block" style="color:rgba(124,58,237,.6);"></i>
        <p class="font-semibold mb-1" style="color:rgba(255,255,255,.7);">Ulanilmoqda...</p>
        <p class="text-xs" style="color:rgba(255,255,255,.3);">{{ connectingStatus }}</p>
      </div>

      <!-- Error -->
      <div v-else-if="state === 'error'" class="text-center animate-scale-in">
        <i class="fa-solid fa-satellite-dish text-5xl mb-5 block fa-shake"
           style="color:rgba(239,68,68,.5); --fa-animation-duration:2s;"></i>
        <h2 class="text-xl font-bold mb-2 text-white">Ulanish Muvaffaqiyatsiz</h2>
        <p class="text-sm mb-6 max-w-xs mx-auto" style="color:rgba(255,255,255,.4);">{{ errorMessage }}</p>
        <div class="flex gap-2 justify-center">
          <button @click="retryJoin"
            class="px-6 py-2.5 rounded-xl font-semibold text-white text-sm transition-all"
            style="background:#6750a4;">
            <i class="fa-solid fa-rotate mr-1.5"></i>Qayta Urinish
          </button>
          <router-link to="/join"
            class="px-6 py-2.5 rounded-xl font-semibold text-sm transition-all"
            style="background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.6);">
            <i class="fa-solid fa-arrow-left mr-1.5"></i>Orqaga
          </router-link>
        </div>
      </div>

      <!-- Waiting -->
      <div v-else-if="state === 'waiting'" class="text-center animate-fade-in">
        <div class="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
             style="background:rgba(103,80,164,.15); border:1px solid rgba(103,80,164,.25);">
          <i class="fa-solid fa-hand-wave text-4xl fa-shake"
             style="color:#a78bfa; --fa-animation-duration:2.5s; --fa-animation-iteration-count:3;"></i>
        </div>
        <h2 class="text-2xl font-bold text-white mb-2">Qo'shildingiz!</h2>
        <p class="mb-1" style="color:rgba(255,255,255,.5);">
          Xush kelibsiz, <strong class="text-white">{{ participantName }}</strong>
        </p>
        <p class="text-sm flex items-center justify-center gap-2" style="color:rgba(255,255,255,.3);">
          <i class="fa-solid fa-hourglass-half fa-spin" style="--fa-animation-duration:3s;"></i>
          Taqdimotchi kutilmoqda...
        </p>
      </div>

      <!-- Active question — WHITE CARD on dark bg, exactly like Mentimeter participant view -->
      <div v-else-if="state === 'question' && currentQuestion"
           class="w-full max-w-md animate-scale-in">

        <!-- Progress -->
        <div class="flex items-center gap-3 mb-4">
          <span class="text-xs font-medium tabular-nums" style="color:rgba(255,255,255,.35);">
            {{ questionIndex + 1 }} / {{ totalQuestions }}
          </span>
          <div class="flex-1 h-0.5 rounded-full overflow-hidden" style="background:rgba(255,255,255,.1);">
            <div class="h-full rounded-full progress-bar" style="background:#6750a4;"
              :style="{ width: ((questionIndex + 1) / totalQuestions * 100) + '%' }"></div>
          </div>
          <div v-if="currentQuestion.timer?.enabled"
            class="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold tabular-nums"
            :style="timer.isDanger.value
              ? 'background:rgba(239,68,68,.2); border:1px solid rgba(239,68,68,.3); color:#fca5a5;'
              : 'background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.6);'">
            <i class="fa-solid fa-stopwatch" style="font-size:9px;"></i>
            {{ timer.formattedTime.value }}
          </div>
        </div>

        <!-- White card -->
        <div class="bg-white rounded-2xl shadow-2xl p-6">
          <!-- Question type badge -->
          <div class="flex items-center gap-2 mb-4">
            <div :class="questionTypeBg(currentQuestion.type)"
              class="w-8 h-8 rounded-xl flex items-center justify-center">
              <i :class="questionTypeIcon(currentQuestion.type)" class="text-sm"></i>
            </div>
            <span class="text-gray-400 text-xs font-semibold tracking-wide uppercase">
              {{ questionTypeLabel(currentQuestion.type) }}
            </span>
          </div>

          <h2 class="text-xl font-bold text-gray-900 mb-5 leading-snug">{{ currentQuestion.text }}</h2>

          <!-- Already answered -->
          <div v-if="hasAnswered" class="text-center py-6">
            <i class="fa-solid fa-circle-check text-4xl text-green-500 fa-bounce block mb-3"></i>
            <p class="font-bold text-gray-900">Javob saqlandi!</p>
            <p v-if="isCorrect === true" class="text-green-600 font-semibold mt-1 flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-trophy text-amber-500 fa-bounce"></i> To'g'ri!
            </p>
            <p v-else-if="isCorrect === false" class="text-red-500 font-semibold mt-1 flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-circle-xmark fa-shake"></i> Noto'g'ri
            </p>
            <p class="text-gray-400 text-sm mt-2">
              <i class="fa-solid fa-ellipsis fa-fade mr-1"></i>Keyingi savol kutilmoqda...
            </p>
          </div>

          <!-- Inputs -->
          <div v-else>
            <!-- Multiple choice / Quiz -->
            <div v-if="currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'quiz'"
              class="space-y-2.5">
              <button v-for="(opt, oi) in currentQuestion.options" :key="opt.id"
                @click="submitAnswer({ optionId: opt.id })"
                :class="[
                  'w-full text-left px-4 py-3.5 rounded-xl border-2 font-semibold text-gray-800 transition-all flex items-center gap-3 active:scale-[.98]',
                  selectedOption === opt.id
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                ]">
                <!-- Mentimeter-style color block on left -->
                <div class="w-1.5 h-8 rounded-full flex-shrink-0"
                     :style="{ background: optionColors[oi % optionColors.length] }"></div>
                <span class="flex-1">{{ opt.text }}</span>
                <i v-if="selectedOption === opt.id"
                   class="fa-solid fa-circle-check text-primary-500 flex-shrink-0"></i>
              </button>
            </div>

            <!-- Open text -->
            <div v-else-if="currentQuestion.type === 'open_text'" class="space-y-3">
              <textarea v-model="textAnswer" rows="3" placeholder="Javobingizni shu yerga kiriting..."
                class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none text-gray-800 resize-none text-sm"></textarea>
              <button @click="submitAnswer({ text: textAnswer })" :disabled="!textAnswer.trim()"
                class="w-full py-3.5 rounded-xl font-bold text-white text-sm disabled:opacity-40 transition-all"
                style="background:#6750a4;">
                <i class="fa-solid fa-paper-plane mr-2"></i>Yuborish
              </button>
            </div>

            <!-- Word cloud -->
            <div v-else-if="currentQuestion.type === 'word_cloud'" class="space-y-3">
              <input v-model="wordAnswer" type="text" placeholder="So'z kiriting..."
                class="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none text-gray-800 text-center font-bold text-lg tracking-wide"
                @keyup.enter="submitAnswer({ text: wordAnswer })" maxlength="80" />
              <button @click="submitAnswer({ text: wordAnswer })" :disabled="!wordAnswer.trim()"
                class="w-full py-3.5 rounded-xl font-bold text-white text-sm disabled:opacity-40 transition-all"
                style="background:#6750a4;">
                <i class="fa-solid fa-cloud mr-2"></i>So'z Qo'shish
              </button>
            </div>

            <!-- Rating -->
            <div v-else-if="currentQuestion.type === 'rating'" class="text-center">
              <div class="flex justify-center gap-2 mb-4">
                <button v-for="n in 5" :key="n" @click="selectedRating = n"
                  :class="n <= selectedRating ? 'scale-125' : 'opacity-30 hover:opacity-60 hover:scale-110'"
                  class="text-4xl transition-all duration-150 cursor-pointer leading-none">
                  <i class="fa-solid fa-star text-amber-400"></i>
                </button>
              </div>
              <p v-if="selectedRating" class="text-gray-600 font-semibold mb-4 text-sm">
                {{ ratingLabel }}
              </p>
              <button @click="submitAnswer({ rating: selectedRating })" :disabled="!selectedRating"
                class="w-full py-3.5 rounded-xl font-bold text-white text-sm disabled:opacity-40 transition-all"
                style="background:#6750a4;">
                <i class="fa-solid fa-star mr-2"></i>Baholashni Yuborish
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Session ended -->
      <div v-else-if="state === 'ended'" class="text-center animate-scale-in">
        <div class="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6"
             style="background:rgba(103,80,164,.2); border:1px solid rgba(103,80,164,.3);">
          <i class="fa-solid fa-champagne-glasses text-4xl fa-bounce" style="color:#c4b5fd;"></i>
        </div>
        <h2 class="text-3xl font-bold text-white mb-3">Sessiya Tugadi!</h2>
        <p class="mb-8" style="color:rgba(255,255,255,.4);">
          Ishtirok etganingiz uchun rahmat, {{ participantName }}!
        </p>
        <router-link to="/join"
          class="px-8 py-3.5 rounded-xl font-bold text-white text-sm transition-all inline-flex items-center gap-2"
          style="background:#6750a4;">
          <i class="fa-solid fa-right-to-bracket"></i>Boshqa Sessiyaga Qo'shilish
        </router-link>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useSocket } from '@/composables/useSocket';
import { useTimer } from '@/composables/useTimer';
import { toast } from 'vue3-toastify';

const route = useRoute();
const { socket, emit, on, off, reconnect } = useSocket();
const timer = useTimer(30);

const participantName = ref(sessionStorage.getItem('participantName') || 'Anonymous');
const participantId   = ref('');
const sessionTitle    = ref('');
const state           = ref('connecting');
const connectingStatus = ref('Ulanish o\'rnatilmoqda...');
const errorMessage    = ref('');
const currentQuestion = ref(null);
const questionIndex   = ref(0);
const totalQuestions  = ref(0);
const hasAnswered     = ref(false);
const isCorrect       = ref(null);
const selectedOption  = ref(null);
const textAnswer      = ref('');
const wordAnswer      = ref('');
const selectedRating  = ref(0);
const questionStartTime = ref(null);
let connectTimeout = null;

// Mentimeter-style colors for option bars
const optionColors = ['#6750a4', '#4caf50', '#ff9800', '#e91e63', '#2196f3', '#00bcd4'];

const ratingLabel = computed(() => ({
  1: 'Juda Yomon', 2: 'Yomon', 3: 'Yaxshi', 4: 'Zo\'r', 5: 'A\'lo',
}[selectedRating.value] || ''));

const questionTypeIcon = (type) => ({
  multiple_choice: 'fa-solid fa-chart-bar text-indigo-600',
  open_text:       'fa-solid fa-pen-nib text-emerald-600',
  word_cloud:      'fa-solid fa-cloud text-sky-600',
  rating:          'fa-solid fa-star text-amber-500',
  quiz:            'fa-solid fa-bullseye text-rose-600',
}[type] || 'fa-solid fa-circle-question text-gray-500');

const questionTypeBg = (type) => ({
  multiple_choice: 'bg-indigo-50', open_text: 'bg-emerald-50',
  word_cloud: 'bg-sky-50', rating: 'bg-amber-50', quiz: 'bg-rose-50',
}[type] || 'bg-gray-100');

const questionTypeLabel = (type) => ({
  multiple_choice: 'Ko\'p Tanlovli', open_text: 'Ochiq Matn',
  word_cloud: 'So\'z Bulutu', rating: 'Baholash', quiz: 'Viktorina',
}[type] || type);

const sendJoin = () => {
  clearTimeout(connectTimeout);
  connectingStatus.value = 'Sessiyaga qo\'shilmoqda...';
  emit('participant:join', { code: route.params.code, name: participantName.value });
};

const retryJoin = () => {
  state.value = 'connecting'; errorMessage.value = '';
  connectingStatus.value = 'Qayta ulanilmoqda...'; reconnect();
};

const submitAnswer = (answer) => {
  if (hasAnswered.value) return;
  const responseTime = questionStartTime.value ? Date.now() - questionStartTime.value : 0;
  emit('participant:answer', { questionId: currentQuestion.value._id, answer, responseTime });
  hasAnswered.value = true;
  if (answer.optionId) selectedOption.value = answer.optionId;
};

const resetAnswerState = () => {
  hasAnswered.value = false; isCorrect.value = null;
  selectedOption.value = null; textAnswer.value = ''; wordAnswer.value = '';
  selectedRating.value = 0; questionStartTime.value = Date.now();
};

onMounted(() => {
  connectTimeout = setTimeout(() => {
    if (state.value === 'connecting') {
      state.value = 'error';
      errorMessage.value = 'Ulanib bo\'lmadi. Internetni tekshirib, qayta urining.';
    }
  }, 12000);

  if (socket.connected) sendJoin();
  else { connectingStatus.value = 'Ulanish kutilmoqda...'; socket.once('connect', sendJoin); }

  socket.on('connect_error', () => {
    if (state.value === 'connecting') connectingStatus.value = 'Ulanish xatosi. Qayta urinilmoqda...';
  });

  on('participant:joined', ({ session, participantId: pid }) => {
    clearTimeout(connectTimeout);
    participantId.value = pid; sessionTitle.value = session.title; state.value = 'waiting';
  });

  on('session:question_activated', ({ question, questionIndex: qi, totalQuestions: total }) => {
    currentQuestion.value = question; questionIndex.value = qi;
    totalQuestions.value = total; state.value = 'question'; resetAnswerState();
    if (question.timer?.enabled) { timer.reset(question.timer.duration); timer.start(); }
  });

  on('session:question_ended', () => { timer.stop(); state.value = 'waiting'; });

  on('participant:answer_confirmed', ({ isCorrect: correct }) => {
    isCorrect.value = correct; timer.stop();
    if (correct === true) toast.success('🎉 To\'g\'ri javob!');
    else if (correct === false) toast.error('❌ Noto\'g\'ri javob');
    else toast.success('✅ Javob saqlandi!');
  });

  on('session:ended', () => { timer.stop(); state.value = 'ended'; });

  on('error', ({ message }) => {
    clearTimeout(connectTimeout);
    if (message === 'Session not found' || message === 'Session has ended') {
      errorMessage.value = message === 'Session not found' ? 'Sessiya topilmadi' : 'Sessiya tugadi'; state.value = 'error';
    } else toast.error(message);
  });
});

onUnmounted(() => {
  clearTimeout(connectTimeout);
  socket.off('connect', sendJoin);
  ['participant:joined', 'session:question_activated', 'session:question_ended',
    'participant:answer_confirmed', 'session:ended', 'error', 'connect_error']
    .forEach(e => off(e));
  timer.stop();
});
</script>
