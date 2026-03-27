<template>
  <div class="min-h-screen" style="background:#0d0d1a;">
    <AppNavbar />

    <main class="page-container py-6">

      <!-- Top bar: search -->
      <div class="flex items-center gap-3 mb-5">
        <div class="relative flex-1 max-w-xs">
          <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-xs" style="color:rgba(255,255,255,.3);"></i>
          <input v-model="searchQuery" type="text" placeholder="Sessiyalarni qidirish..."
            class="pl-8 pr-4 py-2 rounded-xl text-sm focus:outline-none w-full"
            style="background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1); color:white;" />
        </div>
      </div>

      <!-- Stats row — compact -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div v-for="stat in stats" :key="stat.label"
          class="rounded-xl px-4 py-3 flex items-center gap-3 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
          style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" :class="stat.iconBg">
            <i :class="stat.icon" class="text-sm"></i>
          </div>
          <div class="min-w-0">
            <p class="text-lg font-bold text-white leading-none">{{ stat.value }}</p>
            <p class="text-xs mt-0.5 truncate" style="color:rgba(255,255,255,.4);">{{ stat.label }}</p>
          </div>
          <span class="ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0 hidden lg:block" :class="stat.badgeCls">{{ stat.change }}</span>
        </div>
      </div>

      <!-- Filter tabs -->
      <div class="flex items-center gap-2 mb-5 flex-wrap">
        <button v-for="tab in tabs" :key="tab.value"
          @click="activeTab = tab.value"
          :style="activeTab === tab.value
            ? 'background:#6750a4; color:white;'
            : 'background:rgba(255,255,255,.05); color:rgba(255,255,255,.6); border:1px solid rgba(255,255,255,.1);'"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all">
          <i :class="tab.icon" class="text-xs"></i>
          {{ tab.label }}
          <span v-if="tab.count !== undefined"
            class="ml-0.5 px-1.5 py-0.5 rounded-full text-xs"
            :style="activeTab === tab.value ? 'background:rgba(255,255,255,.2);' : 'background:rgba(255,255,255,.1);'">
            {{ tab.count }}
          </span>
        </button>
      </div>

      <!-- Loading -->
      <div v-if="sessionStore.loading" class="flex items-center justify-center py-24">
        <div class="text-center">
          <i class="fa-solid fa-circle-notch fa-spin text-primary-400 text-5xl mb-4 block"></i>
          <p style="color:rgba(255,255,255,.4);">Sessiyalar yuklanmoqda...</p>
        </div>
      </div>

      <!-- Empty state -->
      <div v-else-if="filteredSessions.length === 0" class="text-center py-24">
        <div class="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-5"
             style="background:rgba(124,58,237,.15);">
          <i class="fa-solid fa-clipboard-list text-violet-400 text-4xl"></i>
        </div>
        <h3 class="text-xl font-bold text-white mb-2">Hali sessiyalar yo'q</h3>
        <p class="mb-6" style="color:rgba(255,255,255,.4);">Boshlash uchun birinchi interaktiv sessiyangizni yarating.</p>
        <router-link to="/sessions/create"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-sm transition-all">
          <i class="fa-solid fa-plus"></i> Sessiya Yaratish
        </router-link>
      </div>

      <!-- Session grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        <transition-group name="scale" appear>
          <SessionCard
            v-for="session in filteredSessions"
            :key="session._id"
            :session="session"
            @delete="confirmDelete(session)"
            @launch="launchSession(session)"
            @end="confirmEnd(session)"
          />
        </transition-group>
      </div>
    </main>

    <!-- Delete confirm modal -->
    <ConfirmModal
      v-if="sessionToDelete"
      title="Sessiyani O'chirish"
      :message="`'${sessionToDelete.title}' ni o'chirishni xohlaysizmi? Bu amalni bekor qilib bo'lmaydi.`"
      confirm-label="O'chirish"
      confirm-class="btn-danger"
      @confirm="doDelete"
      @cancel="sessionToDelete = null"
    />

    <!-- End session confirm modal -->
    <ConfirmModal
      v-if="sessionToEnd"
      title="Sessiyani Tugatish"
      :message="`'${sessionToEnd.title}' ni tugatmoqchimisiz? Ishtirokchilar endi javob yubora olmaydi.`"
      confirm-label="Sessiyani Tugatish"
      confirm-class="btn-danger"
      @confirm="doEnd"
      @cancel="sessionToEnd = null"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useSessionStore } from '@/stores/session';
import { useRouter } from 'vue-router';
import AppNavbar from '@/components/common/AppNavbar.vue';
import SessionCard from '@/components/common/SessionCard.vue';
import ConfirmModal from '@/components/common/ConfirmModal.vue';

const authStore = useAuthStore();
const sessionStore = useSessionStore();
const router = useRouter();

const activeTab = ref('all');
const searchQuery = ref('');
const sessionToDelete = ref(null);
const sessionToEnd = ref(null);

const firstName = computed(() => authStore.user?.name?.split(' ')[0] || 'there');
const timeOfDay = computed(() => {
  const h = new Date().getHours();
  if (h < 12) return 'tong';
  if (h < 17) return 'kun';
  return 'kech';
});

const tabs = computed(() => [
  { value: 'all', label: 'Barchasi', icon: 'fa-solid fa-layer-group', count: sessionStore.sessions.length },
  { value: 'active', label: 'Faol', icon: 'fa-solid fa-circle text-green-500', count: sessionStore.sessions.filter(s => s.status === 'active').length },
  { value: 'draft', label: 'Qoralama', icon: 'fa-solid fa-pen-to-square text-amber-500', count: sessionStore.sessions.filter(s => s.status === 'draft').length },
  { value: 'ended', label: 'Tugatilgan', icon: 'fa-solid fa-flag-checkered text-gray-500', count: sessionStore.sessions.filter(s => s.status === 'ended').length },
]);

const filteredSessions = computed(() => {
  let list = sessionStore.sessions;
  if (activeTab.value !== 'all') list = list.filter(s => s.status === activeTab.value);
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    list = list.filter(s => s.title.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
  }
  return list;
});

const stats = computed(() => [
  {
    icon: 'fa-solid fa-chart-bar text-indigo-400',
    iconBg: 'bg-indigo-500/15',
    label: 'Jami Sessiyalar',
    value: sessionStore.sessions.length,
    change: '+' + sessionStore.sessions.filter(s => {
      return new Date(s.createdAt) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    }).length + ' bu hafta',
    badgeCls: 'bg-indigo-500/20 text-indigo-300',
  },
  {
    icon: 'fa-solid fa-circle-dot text-green-400 fa-beat',
    iconBg: 'bg-green-500/15',
    label: 'Hozir Faol',
    value: sessionStore.activeSessions.length,
    change: 'Jonli',
    badgeCls: 'bg-green-500/20 text-green-300',
  },
  {
    icon: 'fa-solid fa-pen-to-square text-amber-400',
    iconBg: 'bg-amber-500/15',
    label: 'Qoralamalar',
    value: sessionStore.draftSessions.length,
    change: 'Ishga tayyor',
    badgeCls: 'bg-amber-500/20 text-amber-300',
  },
  {
    icon: 'fa-solid fa-users text-violet-400',
    iconBg: 'bg-violet-500/15',
    label: 'Jami Ishtirokchilar',
    value: sessionStore.sessions.reduce((a, s) => a + (s.participants?.length || 0), 0),
    change: 'Barcha vaqt',
    badgeCls: 'bg-white/10 text-white/50',
  },
]);

const confirmDelete = (session) => { sessionToDelete.value = session; };
const doDelete = async () => {
  await sessionStore.deleteSession(sessionToDelete.value._id);
  sessionToDelete.value = null;
};

const launchSession = async (session) => {
  await sessionStore.launchSession(session._id);
  router.push(`/sessions/${session._id}/live`);
};

const confirmEnd = (session) => { sessionToEnd.value = session; };
const doEnd = async () => {
  await sessionStore.endSession(sessionToEnd.value._id);
  sessionToEnd.value = null;
};

onMounted(() => sessionStore.fetchSessions());
</script>
