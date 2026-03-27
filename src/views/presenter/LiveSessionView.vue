<template>
  <!-- Exact Mentimeter dark canvas -->
  <div class="h-screen flex flex-col overflow-hidden" style="background:#0d0d1a; color:white;">

    <!-- ── Top bar — white/light like Mentimeter ── -->
    <header class="flex items-center justify-between px-5 py-3 bg-white border-b border-gray-200 flex-shrink-0">
      <div class="flex items-center gap-3">
        <router-link to="/dashboard"
          class="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors">
          <i class="fa-solid fa-arrow-left"></i>
          <span class="hidden sm:block">Mening Taqdimotlarim</span>
        </router-link>
        <div class="w-px h-5 bg-gray-200"></div>
        <!-- Session title -->
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-bolt text-white text-xs"></i>
          </div>
          <span class="font-semibold text-gray-800 text-sm">{{ session?.title }}</span>
        </div>
      </div>

      <!-- Center: Create / Results tabs (Mentimeter style) -->
      <div class="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
        <button class="px-5 py-1.5 rounded-lg bg-white shadow-sm text-gray-800 text-sm font-semibold">
          <i class="fa-solid fa-pen-to-square mr-1.5 text-primary-500"></i>Taqdimot
        </button>
        <router-link :to="`/sessions/${session?._id}/results`"
          class="px-5 py-1.5 rounded-lg text-gray-500 hover:text-gray-700 text-sm font-semibold transition-colors">
          <i class="fa-solid fa-chart-bar mr-1.5"></i>Natijalar
          <span class="ml-1 bg-primary-100 text-primary-700 text-xs px-1.5 py-0.5 rounded-full font-bold">
            {{ totalResponses }}
          </span>
        </router-link>
      </div>

      <!-- Right: share + start -->
      <div class="flex items-center gap-2">
        <!-- participant count -->
        <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 text-sm text-gray-600">
          <i class="fa-solid fa-users text-gray-400 fa-beat" style="--fa-beat-scale:1.1; --fa-animation-duration:2s"></i>
          <span class="font-semibold">{{ participantCount }}</span>
        </div>
        <!-- End session -->
        <button @click="endSession"
          class="px-4 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold transition-all shadow-glow-sm">
          <i class="fa-solid fa-stop-circle mr-1.5"></i>Tugatish
        </button>
      </div>
    </header>

    <!-- ── Main area ── -->
    <div class="flex flex-1 overflow-hidden">

      <!-- ── Left: slide thumbnails (dark, like Mentimeter) ── -->
      <aside class="w-52 flex-shrink-0 flex flex-col overflow-y-auto dark-scroll border-r"
             style="background:#12121f; border-color:rgba(255,255,255,.06);">
        <div class="p-3 space-y-2">
          <button v-for="(q, i) in session?.questions" :key="q._id"
            @click="activateQuestion(i)"
            :class="['slide-thumb w-full text-left', currentIndex === i ? 'active' : '']">
            <!-- Mini slide preview -->
            <div class="aspect-video rounded-lg flex flex-col items-center justify-center p-2 text-center relative overflow-hidden"
                 style="background:#1a1033;">
              <i :class="questionTypeIcon(q.type)" class="text-base mb-1 opacity-70"></i>
              <p class="text-white/60 text-[9px] leading-tight font-medium line-clamp-2">
                {{ q.text || 'Untitled' }}
              </p>
              <!-- Active indicator -->
              <div v-if="currentIndex === i"
                class="absolute top-1.5 right-1.5 w-2 h-2 bg-green-400 rounded-full fa-beat"
                style="animation: fa-beat 1s ease infinite; --fa-beat-scale:1.4;"></div>
            </div>
            <!-- Slide number -->
            <p class="text-white/30 text-[10px] font-medium mt-1 pl-1">{{ i + 1 }}</p>
          </button>
        </div>
      </aside>

      <!-- ── Center: slide canvas ── -->
      <main class="flex-1 flex flex-col items-center justify-center relative overflow-hidden"
            style="background:#1a1033;">

        <!-- Subtle radial glow at center -->
        <div class="absolute inset-0 pointer-events-none"
             style="background:radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,58,237,.07) 0%, transparent 70%);">
        </div>

        <!-- Connecting -->
        <div v-if="!isConnected" class="text-center z-10">
          <i class="fa-solid fa-circle-notch fa-spin text-4xl text-white/30 mb-4 block"></i>
          <p class="text-white/40 text-sm">Ulanilmoqda...</p>
        </div>

        <!-- No question selected -->
        <div v-else-if="currentIndex === -1" class="text-center z-10 animate-fade-in max-w-md">
          <!-- Mentimeter-style join instruction card -->
          <div class="bg-white rounded-2xl shadow-card-dark p-8 mb-6">
            <p class="text-gray-400 text-sm mb-1">O'ting</p>
            <p class="text-gray-900 font-black text-2xl mb-3">sharq.uz/join</p>
            <p class="text-gray-400 text-sm mb-2">Kodni kiriting</p>
            <p class="session-code-display text-center">{{ formatCode(session?.code) }}</p>
            <div class="mt-4 flex items-center gap-3">
              <div class="flex-1 h-px bg-gray-100"></div>
              <p class="text-gray-300 text-xs">yoki QR koddan foydalaning</p>
              <div class="flex-1 h-px bg-gray-100"></div>
            </div>
            <div class="flex justify-center mt-3">
              <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="QR Code" class="w-24 h-24 rounded-lg" />
              <div v-else class="w-24 h-24 bg-gray-900 rounded-xl flex items-center justify-center">
                <i class="fa-solid fa-qrcode text-white text-4xl"></i>
              </div>
            </div>
          </div>
          <p class="text-white/25 text-xs flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-hand-pointer"></i>
            Boshlash uchun chapdan slayd tanlang
          </p>
        </div>

        <!-- Active question -->
        <div v-else-if="activeQuestion" class="w-full max-w-3xl z-10 px-8 animate-scale-in">
          <!-- Question text -->
          <div class="text-center mb-8">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                 style="background:rgba(124,58,237,.2); color:#c4b5fd; border:1px solid rgba(124,58,237,.3);">
              <i :class="questionTypeIcon(activeQuestion.type)" class="text-xs"></i>
              {{ questionTypeLabel(activeQuestion.type) }}
              · {{ currentIndex + 1 }} / {{ session?.questions?.length }}
            </div>
            <h2 class="text-2xl sm:text-3xl font-bold text-white leading-snug">
              {{ activeQuestion.text }}
            </h2>
          </div>

          <!-- Timer -->
          <div v-if="activeQuestion.timer?.enabled" class="flex justify-center mb-6">
            <div class="flex items-center gap-2 px-4 py-2 rounded-xl border"
                 :style="timer.isDanger.value
                   ? 'background:rgba(239,68,68,.2); border-color:rgba(239,68,68,.4); color:#fca5a5;'
                   : 'background:rgba(255,255,255,.06); border-color:rgba(255,255,255,.1); color:rgba(255,255,255,.7);'">
              <i class="fa-solid fa-stopwatch text-xs"></i>
              <span class="font-black text-xl tabular-nums">{{ timer.formattedTime.value }}</span>
            </div>
          </div>

          <!-- Live results -->
          <LiveResults :question="activeQuestion" :results="liveResults" class="mb-6" />

          <!-- Response bar -->
          <div class="flex items-center justify-center gap-2 text-sm mb-6"
               style="color:rgba(255,255,255,.4);">
            <i class="fa-solid fa-check-double text-green-400/70 text-xs"></i>
            <span class="font-bold text-white/70">{{ liveResults?.totalResponses || 0 }}</span>
            <span>/ {{ participantCount }} javoblar</span>
          </div>

          <!-- Controls -->
          <div class="flex gap-2 justify-center">
            <button @click="activateQuestion(currentIndex - 1)" :disabled="currentIndex === 0"
              class="px-5 py-2 rounded-xl font-semibold text-sm disabled:opacity-25 transition-all"
              style="background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.1); color:white;">
              <i class="fa-solid fa-arrow-left mr-1"></i> Oldingi
            </button>
            <button @click="endCurrentQuestion"
              class="px-5 py-2 rounded-xl font-semibold text-sm transition-all"
              style="background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.7);">
              <i class="fa-solid fa-stop mr-1"></i> To'xtatish
            </button>
            <button @click="activateQuestion(currentIndex + 1)"
              :disabled="currentIndex >= session?.questions?.length - 1"
              class="px-5 py-2 rounded-xl font-semibold text-sm disabled:opacity-25 transition-all"
              style="background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.1); color:white;">
              Keyingi <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
          </div>
        </div>
      </main>

      <!-- ── Right: settings panel (light, like Mentimeter) ── -->
      <aside class="w-64 flex-shrink-0 bg-white border-l border-gray-200 overflow-y-auto hidden xl:flex flex-col">
        <div class="p-4 border-b border-gray-100">
          <h3 class="font-bold text-gray-800 text-sm">Slayd</h3>
        </div>

        <!-- Join info box — matches screenshot -->
        <div class="p-4">
          <div class="bg-primary-50 border border-primary-100 rounded-xl p-3 mb-4">
            <p class="text-primary-700 text-xs font-semibold mb-1">
              <i class="fa-solid fa-circle fa-beat mr-1" style="color:#6750a4; font-size:7px;"></i>
              Sessiya Faol
            </p>
            <p class="text-primary-900 font-black text-lg tracking-widest">
              {{ session?.code }}
            </p>
            <p class="text-primary-500 text-[10px] mt-1">
              <i class="fa-solid fa-clock mr-1"></i>
              Sessiya tugaguncha faol
            </p>
          </div>

          <div class="space-y-3">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500 flex items-center gap-1.5">
                <i class="fa-solid fa-users text-gray-400"></i> Ishtirokchilar
              </span>
              <span class="font-bold text-gray-800">{{ participantCount }}</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500 flex items-center gap-1.5">
                <i class="fa-solid fa-reply text-gray-400"></i> Javoblar
              </span>
              <span class="font-bold text-gray-800">{{ liveResults?.totalResponses || 0 }}</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500 flex items-center gap-1.5">
                <i class="fa-solid fa-circle-question text-gray-400"></i> Savollar
              </span>
              <span class="font-bold text-gray-800">{{ session?.questions?.length || 0 }}</span>
            </div>
          </div>
        </div>

        <div class="p-4 border-t border-gray-100 mt-auto">
          <button @click="endSession"
            class="w-full py-2.5 rounded-xl text-sm font-semibold text-red-500 border border-red-100 bg-red-50 hover:bg-red-100 transition-colors">
            <i class="fa-solid fa-stop-circle mr-1.5"></i>Tugatish Session
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSessionStore } from '@/stores/session';
import { useSocket } from '@/composables/useSocket';
import { useTimer } from '@/composables/useTimer';
import LiveResults from '@/components/charts/LiveResults.vue';
import QRCode from 'qrcode';
import { toast } from 'vue3-toastify';

const route = useRoute();
const router = useRouter();
const sessionStore = useSessionStore();
const { isConnected, emit, on, off } = useSocket();

const session = ref(null);
const currentIndex = ref(-1);
const participantCount = ref(0);
const liveResults = ref(null);
const qrCodeUrl = ref('');
const totalResponses = ref(0);
const timer = useTimer(30, () => endCurrentQuestion());

const activeQuestion = computed(() =>
  currentIndex.value >= 0 ? session.value?.questions?.[currentIndex.value] : null
);

const formatCode = (code) => code ? code.replace(/(.{3})(.{3})/, '$1 $2') : '';

const generateQR = async (code) => {
  try {
    qrCodeUrl.value = await QRCode.toDataURL(
      `${window.location.origin}/join/${code}`,
      { width: 96, margin: 1, color: { dark: '#1a1033', light: '#ffffff' } }
    );
  } catch {}
};

const questionTypeIcon = (type) => ({
  multiple_choice: 'fa-solid fa-chart-bar text-indigo-300',
  open_text:       'fa-solid fa-pen-nib text-emerald-300',
  word_cloud:      'fa-solid fa-cloud text-sky-300',
  rating:          'fa-solid fa-star text-amber-300',
  quiz:            'fa-solid fa-bullseye text-rose-300',
}[type] || 'fa-solid fa-circle-question text-white/40');

const questionTypeLabel = (type) => ({
  multiple_choice: 'Ko\'p Tanlovli', open_text: 'Ochiq Matn',
  word_cloud: 'So\'z Bulutu', rating: 'Baholash', quiz: 'Viktorina',
}[type] || type);

const activateQuestion = async (index) => {
  if (index < 0 || index >= session.value?.questions?.length) return;
  currentIndex.value = index;
  liveResults.value = null;
  const q = session.value.questions[index];
  if (q.timer?.enabled) { timer.reset(q.timer.duration); timer.start(); }
  else timer.stop();
  emit('presenter:activate_question', { sessionId: session.value._id, questionIndex: index });
};

const endCurrentQuestion = () => {
  timer.stop();
  emit('presenter:end_question', { sessionId: session.value._id });
};

const endSession = async () => {
  if (!confirm('Bu sessiyani tugatmoqchimisiz?')) return;
  timer.stop();
  emit('presenter:end_session', { sessionId: session.value._id });
  await sessionStore.updateSession(session.value._id, { status: 'ended' });
  router.push(`/sessions/${session.value._id}/results`);
};

onMounted(async () => {
  try {
    session.value = await sessionStore.fetchSession(route.params.id);
    await generateQR(session.value.code);
    await sessionStore.updateSession(session.value._id, { status: 'active' });
    emit('presenter:join', { sessionId: session.value._id });

    on('presenter:joined', ({ participantCount: c }) => { participantCount.value = c; });
    on('session:participant_count', ({ count }) => { participantCount.value = count; });
    on('session:results_updated', ({ results, totalResponses: tr }) => {
      liveResults.value = { ...results, totalResponses: tr };
      totalResponses.value = tr;
    });
    on('error', ({ message }) => toast.error(message));
  } catch {
    toast.error('Sessiyani yuklashda xato');
    router.push('/dashboard');
  }
});

onUnmounted(() => {
  ['presenter:joined', 'session:participant_count', 'session:results_updated', 'error']
    .forEach(e => off(e));
  timer.stop();
});
</script>
