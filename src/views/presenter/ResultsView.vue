<template>
  <div class="min-h-screen" style="background:#0d0d1a;">
    <AppNavbar />
    <main class="page-container py-8">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div class="flex items-center gap-4">
            <router-link to="/dashboard"
              class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all"
              style="background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.09); color:rgba(255,255,255,.6);">
              <i class="fa-solid fa-arrow-left text-xs"></i>Back
            </router-link>
            <div>
              <h1 class="text-2xl font-bold text-white">{{ session?.title }}</h1>
              <p class="text-sm flex items-center gap-1.5 mt-0.5" style="color:rgba(255,255,255,.4);">
                <i class="fa-solid fa-chart-pie text-violet-400"></i> Sessiya Natijalari
              </p>
            </div>
          </div>
          <div class="flex gap-3">
            <button @click="exportCSV"
              class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style="background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.7);">
              <i class="fa-solid fa-file-csv text-green-400"></i> CSV Eksport
            </button>
            <button @click="exportPDF"
              class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style="background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.7);">
              <i class="fa-solid fa-file-pdf text-red-400"></i> PDF Eksport
            </button>
          </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="flex items-center justify-center py-24">
          <i class="fa-solid fa-circle-notch fa-spin text-violet-400 text-5xl"></i>
        </div>

        <div v-else-if="resultsData">
          <!-- Stats overview -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            <div v-for="kpi in kpiCards" :key="kpi.label"
              class="rounded-xl px-4 py-3 flex items-center gap-3 hover:-translate-y-0.5 transition-all"
              style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
              <div :class="kpi.iconBg" class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                <i :class="kpi.icon" class="text-sm"></i>
              </div>
              <div class="min-w-0">
                <p class="text-lg font-bold text-white leading-none">{{ kpi.value }}</p>
                <p class="text-xs mt-0.5 truncate" style="color:rgba(255,255,255,.4);">{{ kpi.label }}</p>
              </div>
            </div>
          </div>

          <!-- Questions results -->
          <div class="space-y-6">
            <div v-for="(question, i) in session.questions" :key="question._id"
              class="rounded-2xl overflow-hidden"
              style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
              <!-- Question header -->
              <div class="flex items-center gap-4 px-6 py-4"
                   style="border-bottom:1px solid rgba(255,255,255,.07);">
                <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
                  {{ i + 1 }}
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-1">
                    <div :class="questionTypeBg(question.type)"
                      class="w-7 h-7 rounded-lg flex items-center justify-center">
                      <i :class="questionTypeIcon(question.type)" class="text-sm"></i>
                    </div>
                    <span class="text-xs px-2 py-0.5 rounded-full font-semibold"
                          style="background:rgba(124,58,237,.2); color:#c4b5fd;">
                      {{ questionTypeLabel(question.type) }}
                    </span>
                  </div>
                  <h3 class="font-bold text-white">{{ question.text }}</h3>
                </div>
                <div class="text-right">
                  <p class="text-2xl font-black text-violet-300">
                    {{ question.results?.totalResponses || 0 }}
                  </p>
                  <p class="text-xs flex items-center gap-1 justify-end" style="color:rgba(255,255,255,.4);">
                    <i class="fa-solid fa-reply"></i> javoblar
                  </p>
                </div>
              </div>

              <div class="px-6 py-5">
                <!-- Multiple Choice / Quiz -->
                <div v-if="question.type === 'multiple_choice' || question.type === 'quiz'">
                  <div class="space-y-4">
                    <div v-for="option in question.options" :key="option.id">
                      <div class="flex items-center justify-between mb-1.5">
                        <div class="flex items-center gap-2">
                          <i v-if="question.type === 'quiz'"
                            :class="option.isCorrect ? 'fa-solid fa-check text-green-400' : 'fa-solid fa-xmark text-white/30'"
                            class="text-sm w-4"></i>
                          <span class="font-medium text-white/80">{{ option.text }}</span>
                        </div>
                        <div class="flex items-center gap-3">
                          <span class="text-sm" style="color:rgba(255,255,255,.4);">{{ getCount(question, option.id) }}</span>
                          <span class="font-bold text-white w-10 text-right">
                            {{ getPercent(question, option.id) }}%
                          </span>
                        </div>
                      </div>
                      <div class="h-8 rounded-xl overflow-hidden" style="background:rgba(255,255,255,.06);">
                        <div
                          :style="{ width: getPercent(question, option.id) + '%' }"
                          :class="[
                            'h-full rounded-xl transition-all duration-1000 flex items-center px-3',
                            question.type === 'quiz'
                              ? option.isCorrect ? 'bg-green-500' : 'bg-red-500/70'
                              : optionColors[question.options.indexOf(option) % optionColors.length]
                          ]">
                          <span v-if="getPercent(question, option.id) > 10"
                            class="text-white text-xs font-bold">
                            {{ getPercent(question, option.id) }}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <!-- Pie chart -->
                  <div class="mt-6 flex justify-center">
                    <div class="w-48 h-48">
                      <Doughnut v-if="getChartData(question)" :data="getChartData(question)" :options="chartOptions" />
                    </div>
                  </div>
                </div>

                <!-- Rating -->
                <div v-else-if="question.type === 'rating'">
                  <div class="text-center mb-6">
                    <p class="text-6xl font-black text-violet-300">{{ getAvgRating(question) }}</p>
                    <div class="flex justify-center gap-1 mt-2">
                      <i v-for="n in 5" :key="n"
                        :class="n <= Math.round(getAvgRating(question)) ? 'fa-solid fa-star text-yellow-400' : 'fa-regular fa-star text-white/20'"
                        class="text-2xl"></i>
                    </div>
                    <p class="text-sm mt-1" style="color:rgba(255,255,255,.4);">O'rtacha baho</p>
                  </div>
                  <div class="space-y-2">
                    <div v-for="n in [5,4,3,2,1]" :key="n" class="flex items-center gap-3">
                      <span class="text-sm w-8 flex items-center gap-0.5" style="color:rgba(255,255,255,.6);">
                        {{ n }}<i class="fa-solid fa-star text-yellow-400 text-xs ml-0.5"></i>
                      </span>
                      <div class="flex-1 h-6 rounded-full overflow-hidden" style="background:rgba(255,255,255,.07);">
                        <div class="h-full bg-yellow-400 rounded-full transition-all duration-1000"
                          :style="{ width: getRatingPercent(question, n) + '%' }"></div>
                      </div>
                      <span class="text-sm w-6" style="color:rgba(255,255,255,.4);">{{ getRatingCount(question, n) }}</span>
                    </div>
                  </div>
                </div>

                <!-- Word cloud / Open text -->
                <div v-else-if="question.type === 'word_cloud' || question.type === 'open_text'">
                  <div v-if="question.type === 'word_cloud'"
                    :ref="el => { if(el) cloudRefs[question._id] = el }"
                    class="relative w-full rounded-2xl overflow-hidden"
                    style="height:280px; background:rgba(255,255,255,.03);">
                    <span v-for="item in (cloudData[question._id] || [])" :key="item.word"
                      class="absolute font-bold cursor-default select-none leading-none"
                      :style="{
                        left: item.x + 'px',
                        top: item.y + 'px',
                        fontSize: item.size + 'px',
                        color: item.color,
                        fontWeight: item.size > 36 ? 800 : 700,
                      }">
                      {{ item.word }}
                    </span>
                    <p v-if="!(cloudData[question._id]?.length)"
                      class="absolute inset-0 flex items-center justify-center text-white/30 text-sm">
                      Hali javoblar yo'q
                    </p>
                  </div>
                  <div v-else class="space-y-2 max-h-64 overflow-y-auto">
                    <div v-for="(text, ti) in question.results?.texts || []" :key="ti"
                      class="flex items-start gap-3 px-4 py-3 rounded-xl"
                      style="background:rgba(255,255,255,.05);">
                      <i class="fa-solid fa-quote-left text-violet-400/50 mt-0.5 flex-shrink-0"></i>
                      <span class="text-sm" style="color:rgba(255,255,255,.7);">{{ text }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { Doughnut } from 'vue-chartjs';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useSessionStore } from '@/stores/session';
import AppNavbar from '@/components/common/AppNavbar.vue';
import { toast } from 'vue3-toastify';

ChartJS.register(ArcElement, Tooltip, Legend);

const route = useRoute();
const sessionStore = useSessionStore();
const session = ref(null);
const resultsData = ref(null);
const loading = ref(true);

const optionColors = ['bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-orange-500', 'bg-green-500', 'bg-cyan-500'];
const cloudPalette = ['#5765f2','#e05c5c','#9b59b6','#5765f2','#e05c5c','#3b82f6','#e05c5c','#5765f2','#8b5cf6'];
const cloudRefs = ref({});
const cloudData = ref({});

const buildWordCloud = (question) => {
  const container = cloudRefs.value[question._id];
  if (!container) return;
  const W = container.offsetWidth;
  const H = container.offsetHeight;
  if (!W || !H) return;

  const freq = {};
  (question.results?.texts || []).forEach(t => {
    const phrase = t.trim().toLowerCase();
    if (phrase.length > 0) freq[phrase] = (freq[phrase] || 0) + 1;
  });
  const words = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 30);
  if (!words.length) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const boxes = [];
  const result = [];
  const cx = W / 2, cy = H / 2;
  const PAD_X = 22, PAD_Y = 14;

  words.forEach(([word], idx) => {
    const MIN = 13, MAX = 48;
    const size = words.length <= 1 ? MAX : Math.round(MAX - (idx / (words.length - 1)) * (MAX - MIN));
    ctx.font = `800 ${size}px Inter, system-ui, sans-serif`;
    const tw = ctx.measureText(word).width + 2;
    const th = size * 1.2;
    let placed = false;
    for (let r = 0; r <= Math.max(W, H) * 0.7; r += 3) {
      const steps = Math.max(12, Math.round(2 * Math.PI * Math.max(r, 1) / 8));
      for (let s = 0; s < steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const x = Math.round(cx + r * Math.cos(a) - tw / 2);
        const y = Math.round(cy + r * Math.sin(a) - th / 2);
        if (x < 8 || y < 6 || x + tw > W - 8 || y + th > H - 6) continue;
        const overlaps = boxes.some(b =>
          x < b.x + b.w + PAD_X && x + tw + PAD_X > b.x &&
          y < b.y + b.h + PAD_Y && y + th + PAD_Y > b.y
        );
        if (!overlaps) {
          boxes.push({ x, y, w: tw, h: th });
          result.push({ word, x, y, size, color: cloudPalette[idx % cloudPalette.length] });
          placed = true; break;
        }
      }
      if (placed) break;
    }
  });
  cloudData.value[question._id] = result;
};

const chartOptions = { responsive: true, plugins: { legend: { display: false } }, cutout: '65%' };

const kpiCards = computed(() => {
  if (!resultsData.value) return [];
  return [
    { icon: 'fa-solid fa-users text-indigo-400', iconBg: 'bg-indigo-500/15', label: 'Ishtirokchilar', value: resultsData.value.stats.totalParticipants },
    { icon: 'fa-solid fa-reply text-violet-400', iconBg: 'bg-violet-500/15', label: 'Jami Javoblar', value: resultsData.value.stats.totalResponses },
    { icon: 'fa-solid fa-circle-question text-pink-400', iconBg: 'bg-pink-500/15', label: 'Savollar', value: session.value?.questions?.length || 0 },
    { icon: 'fa-solid fa-clock text-orange-400', iconBg: 'bg-orange-500/15', label: 'Davomiylik', value: resultsData.value.stats.duration !== null ? resultsData.value.stats.duration + 'm' : '—' },
  ];
});

const questionTypeIcon = (type) => ({
  multiple_choice: 'fa-solid fa-chart-bar text-indigo-600',
  open_text:       'fa-solid fa-pen-nib text-emerald-600',
  word_cloud:      'fa-solid fa-cloud text-sky-600',
  rating:          'fa-solid fa-star text-amber-500',
  quiz:            'fa-solid fa-bullseye text-rose-600',
}[type] || 'fa-solid fa-circle-question text-gray-500');

const questionTypeBg = (type) => ({
  multiple_choice: 'bg-indigo-500/20', open_text: 'bg-emerald-500/20',
  word_cloud: 'bg-sky-500/20', rating: 'bg-amber-500/20', quiz: 'bg-rose-500/20',
}[type] || 'bg-white/10');

const questionTypeLabel = (type) => ({
  multiple_choice: 'Ko\'p Tanlovli', open_text: 'Ochiq Matn',
  word_cloud: 'So\'z Bulutu', rating: 'Baholash', quiz: 'Viktorina',
}[type] || type);

const getCount = (question, optionId) => {
  const c = question.results?.counts;
  if (!c) return 0;
  return (typeof c.get === 'function' ? c.get(optionId) : c[optionId]) || 0;
};
const getPercent = (question, optionId) => {
  const total = question.results?.totalResponses || 0;
  return total ? Math.round((getCount(question, optionId) / total) * 100) : 0;
};
const getAvgRating = (question) => {
  const r = question.results?.ratings || [];
  return r.length ? (r.reduce((a, b) => a + b, 0) / r.length).toFixed(1) : '0.0';
};
const getRatingCount = (q, n) => (q.results?.ratings || []).filter(r => r === n).length;
const getRatingPercent = (q, n) => {
  const total = (q.results?.ratings || []).length;
  return total ? Math.round((getRatingCount(q, n) / total) * 100) : 0;
};
const getWordList = (q) => {
  const freq = {};
  (q.results?.texts || []).forEach(t => {
    const phrase = t.trim().toLowerCase();
    if (phrase.length > 0) freq[phrase] = (freq[phrase] || 0) + 1;
  });
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([w]) => w);
};
const wordSize = (q, word) => {
  const freq = (q.results?.texts || []).filter(t => t.toLowerCase().includes(word)).length;
  return Math.min(2.2, 0.9 + freq * 0.2);
};
const getChartData = (question) => {
  if (!question.options?.length) return null;
  const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#10b981', '#3b82f6'];
  return {
    labels: question.options.map(o => o.text),
    datasets: [{ data: question.options.map(o => getCount(question, o.id)), backgroundColor: question.options.map((_, i) => colors[i % colors.length]), borderWidth: 0 }],
  };
};
const exportCSV = () => {
  if (!session.value) return;
  let csv = `Session: ${session.value.title}\nCode: ${session.value.code}\n\n`;
  session.value.questions.forEach((q, i) => {
    csv += `Question ${i + 1}: ${q.text}\nType: ${q.type}\nResponses: ${q.results?.totalResponses || 0}\n`;
    if (q.options) q.options.forEach(o => { csv += `  ${o.text}: ${getCount(q, o.id)} (${getPercent(q, o.id)}%)\n`; });
    csv += '\n';
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `${session.value.code}_results.csv`; a.click();
  URL.revokeObjectURL(url);
  toast.success('CSV eksport qilindi!');
};
const exportPDF = () => { toast.info('Chop etish/PDF sifatida saqlash uchun Ctrl+P dan foydalaning'); window.print(); };

onMounted(async () => {
  try {
    resultsData.value = await sessionStore.getResults(route.params.id);
    session.value = resultsData.value.session;
    await nextTick();
    session.value?.questions?.forEach(q => {
      if (q.type === 'word_cloud') nextTick(() => buildWordCloud(q));
    });
  } finally { loading.value = false; }
});
</script>
