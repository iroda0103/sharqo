<template>
  <div class="min-h-screen" style="background:#0d0d1a;">
    <AppNavbar />
    <main class="page-container py-6">

      <!-- Top bar -->
      <div class="flex items-center justify-between mb-5">
        <h1 class="text-lg font-bold text-white flex items-center gap-2">
          <i class="fa-solid fa-chart-line text-violet-400 text-base"></i>
          Tahlil
        </h1>
      </div>

      <div v-if="loading" class="flex items-center justify-center py-24">
        <i class="fa-solid fa-circle-notch fa-spin text-violet-400 text-5xl"></i>
      </div>

      <div v-else-if="analytics">
        <!-- KPI Cards — compact -->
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
            <div class="ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0 hidden lg:block" :class="kpi.badgeClass">{{ kpi.trend }}</div>
          </div>
        </div>

        <!-- Charts row -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <!-- Status doughnut -->
          <div class="rounded-xl p-4"
               style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
            <h2 class="font-semibold text-white text-sm mb-3 flex items-center gap-2">
              <i class="fa-solid fa-chart-pie text-violet-400 text-xs"></i>
              Sessiya Holati Tahlili
            </h2>
            <div class="flex items-center justify-center">
              <div class="w-36 h-36">
                <Doughnut v-if="statusChartData" :data="statusChartData" :options="doughnutOptions" />
              </div>
            </div>
            <div class="flex justify-center gap-4 mt-3">
              <div v-for="item in statusLegend" :key="item.label" class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: item.color }"></div>
                <span class="text-sm" style="color:rgba(255,255,255,.6);">
                  {{ item.label }}: <strong class="text-white">{{ item.value }}</strong>
                </span>
              </div>
            </div>
          </div>

          <!-- Participants bar chart -->
          <div class="rounded-xl p-4"
               style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
            <h2 class="font-semibold text-white text-sm mb-3 flex items-center gap-2">
              <i class="fa-solid fa-users text-violet-400 text-xs"></i>
              Sessiya Boshiga Ishtirokchilar
            </h2>
            <div class="h-36">
              <Bar v-if="participantsChartData" :data="participantsChartData" :options="barOptions" />
            </div>
          </div>
        </div>

        <!-- Recent sessions table -->
        <div class="rounded-xl overflow-hidden"
             style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
          <div class="flex items-center gap-2 px-4 py-3"
               style="border-bottom:1px solid rgba(255,255,255,.07);">
            <i class="fa-solid fa-table-list text-xs" style="color:rgba(255,255,255,.3);"></i>
            <h2 class="font-semibold text-white text-sm">So'nggi Sessiyalar</h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead style="background:rgba(255,255,255,.03); border-bottom:1px solid rgba(255,255,255,.06);">
                <tr>
                  <th class="text-left px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
                      style="color:rgba(255,255,255,.35);">
                    <i class="fa-solid fa-presentation-screen mr-1"></i>Sessiya
                  </th>
                  <th class="text-left px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
                      style="color:rgba(255,255,255,.35);">
                    <i class="fa-solid fa-hashtag mr-1"></i>Kod
                  </th>
                  <th class="text-left px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
                      style="color:rgba(255,255,255,.35);">Holat</th>
                  <th class="text-left px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
                      style="color:rgba(255,255,255,.35);">
                    <i class="fa-solid fa-users mr-1"></i>Ishtirokchilar
                  </th>
                  <th class="text-left px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
                      style="color:rgba(255,255,255,.35);">
                    <i class="fa-regular fa-calendar mr-1"></i>Sana
                  </th>
                  <th class="px-4 py-2.5"></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="session in analytics.sessions" :key="session._id"
                  class="transition-colors"
                  style="border-bottom:1px solid rgba(255,255,255,.04);"
                  onmouseover="this.style.background='rgba(255,255,255,.03)'"
                  onmouseout="this.style.background=''">
                  <td class="px-4 py-3">
                    <p class="font-semibold text-white text-sm">{{ session.title }}</p>
                    <p class="text-xs" style="color:rgba(255,255,255,.35);">{{ session.description?.slice(0, 50) }}</p>
                  </td>
                  <td class="px-4 py-3">
                    <span class="font-mono font-bold text-violet-300 px-2 py-0.5 rounded-lg text-xs"
                          style="background:rgba(124,58,237,.15);">
                      {{ session.code }}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    <span class="flex items-center gap-1 w-fit px-2 py-0.5 rounded-full text-xs font-semibold"
                      :style="{
                        active: 'background:rgba(16,185,129,.15); color:#6ee7b7;',
                        draft:  'background:rgba(245,158,11,.15); color:#fcd34d;',
                        ended:  'background:rgba(255,255,255,.07); color:rgba(255,255,255,.4);',
                      }[session.status] || 'background:rgba(255,255,255,.07); color:rgba(255,255,255,.4);'">
                      <i v-if="session.status === 'active'" class="fa-solid fa-circle text-[8px] fa-beat" style="--fa-beat-scale:1.5"></i>
                      <i v-else-if="session.status === 'draft'" class="fa-solid fa-pen-to-square text-[10px]"></i>
                      <i v-else class="fa-solid fa-flag-checkered text-[10px]"></i>
                      {{ session.status }}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    <span class="font-semibold text-white text-sm flex items-center gap-1">
                      <i class="fa-solid fa-users text-xs" style="color:rgba(255,255,255,.3);"></i>
                      {{ session.participants?.length || 0 }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-xs" style="color:rgba(255,255,255,.4);">{{ formatDate(session.createdAt) }}</td>
                  <td class="px-4 py-3">
                    <router-link :to="`/sessions/${session._id}/results`"
                      class="text-violet-400 hover:text-violet-300 text-xs font-medium flex items-center gap-1 transition-colors">
                      Ko'rish <i class="fa-solid fa-arrow-right text-xs"></i>
                    </router-link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Doughnut, Bar } from 'vue-chartjs';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title,
} from 'chart.js';
import { useSessionStore } from '@/stores/session';
import AppNavbar from '@/components/common/AppNavbar.vue';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const sessionStore = useSessionStore();
const analytics = ref(null);
const loading = ref(true);

const kpiCards = computed(() => {
  if (!analytics.value) return [];
  return [
    { icon: 'fa-solid fa-layer-group text-indigo-400', iconBg: 'bg-indigo-500/15', label: 'Jami Sessiyalar', value: analytics.value.totalSessions, trend: 'Barcha vaqt', badgeClass: 'bg-indigo-500/20 text-indigo-300' },
    { icon: 'fa-solid fa-circle-dot text-green-400 fa-beat', iconBg: 'bg-green-500/15', label: 'Faol Sessiyalar', value: analytics.value.activeSessions, trend: 'Hozir', badgeClass: 'bg-green-500/20 text-green-300' },
    { icon: 'fa-solid fa-users text-violet-400', iconBg: 'bg-violet-500/15', label: 'Jami Ishtirokchilar', value: analytics.value.totalParticipants, trend: 'Qo\'shilgan', badgeClass: 'bg-white/10 text-white/40' },
    { icon: 'fa-solid fa-comments text-pink-400', iconBg: 'bg-pink-500/15', label: 'Jami Javoblar', value: analytics.value.totalResponses, trend: 'Yig\'ilgan', badgeClass: 'bg-pink-500/20 text-pink-300' },
  ];
});

const statusLegend = computed(() => {
  if (!analytics.value) return [];
  const a = analytics.value;
  return [
    { label: 'Faol', value: a.activeSessions, color: '#10b981' },
    { label: 'Tugatilgan', value: a.completedSessions, color: '#6b7280' },
    { label: 'Qoralama', value: a.totalSessions - a.activeSessions - a.completedSessions, color: '#f59e0b' },
  ];
});

const statusChartData = computed(() => {
  if (!analytics.value) return null;
  const a = analytics.value;
  return {
    labels: ['Faol', 'Tugatilgan', 'Qoralama'],
    datasets: [{ data: [a.activeSessions, a.completedSessions, a.totalSessions - a.activeSessions - a.completedSessions], backgroundColor: ['#10b981', '#6b7280', '#f59e0b'], borderWidth: 0 }],
  };
});

const participantsChartData = computed(() => {
  if (!analytics.value?.sessions?.length) return null;
  const sessions = analytics.value.sessions.slice(0, 8).reverse();
  return {
    labels: sessions.map(s => s.title.slice(0, 12) + (s.title.length > 12 ? '…' : '')),
    datasets: [{ label: 'Ishtirokchilar', data: sessions.map(s => s.participants?.length || 0), backgroundColor: '#6366f1', borderRadius: 8 }],
  };
});

const doughnutOptions = { responsive: true, plugins: { legend: { display: false } }, cutout: '65%' };
const barOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,.06)' }, ticks: { color: 'rgba(255,255,255,.35)' } },
    x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,.35)' } },
  },
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

onMounted(async () => {
  try { analytics.value = await sessionStore.getAnalytics(); }
  finally { loading.value = false; }
});
</script>
