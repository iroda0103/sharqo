<template>
  <div class="h-screen flex flex-col overflow-hidden" style="background:#0d0d1a; color:white;">

    <!-- ── Top bar (white, like Mentimeter) ── -->
    <header class="flex items-center justify-between px-5 py-3 bg-white border-b border-gray-200 flex-shrink-0">
      <!-- Left -->
      <div class="flex items-center gap-3">
        <router-link to="/dashboard"
          class="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors">
          <i class="fa-solid fa-arrow-left"></i>
          <span class="hidden sm:block">Mening Taqdimotlarim</span>
        </router-link>
        <div class="w-px h-5 bg-gray-200"></div>
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-bolt text-white text-xs"></i>
          </div>
          <input v-model="form.title"
            placeholder="Nomsiz taqdimot"
            class="font-semibold text-gray-800 text-sm bg-transparent border-none focus:outline-none w-48 sm:w-64"
            maxlength="120" />
        </div>
      </div>

      <!-- Center tab -->
      <div class="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
        <button class="px-5 py-1.5 rounded-lg bg-white shadow-sm text-gray-800 text-sm font-semibold">
          <i class="fa-solid fa-pen-to-square mr-1.5 text-primary-500"></i>Yaratish
        </button>
      </div>

      <!-- Right -->
      <div class="flex items-center gap-2">
        <button @click="saveSession" :disabled="!form.title.trim() || saving"
          class="px-4 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold transition-all shadow-glow-sm disabled:opacity-40">
          <i v-if="saving" class="fa-solid fa-circle-notch fa-spin mr-1.5"></i>
          <i v-else class="fa-solid fa-floppy-disk mr-1.5"></i>
          {{ saving ? 'Saqlanmoqda...' : (isEditing ? 'O\'zgarishlarni Saqlash' : 'Yaratish va Ishga Tushurish') }}
        </button>
      </div>
    </header>

    <!-- ── Main area ── -->
    <div class="flex flex-1 overflow-hidden">

      <!-- ── Left: slide list ── -->
      <aside class="flex flex-col flex-shrink-0 overflow-hidden"
             style="width:172px; background:#12121f; border-right:1px solid rgba(255,255,255,.06);">

        <!-- New slide button -->
        <div class="p-3 flex-shrink-0" style="border-bottom:1px solid rgba(255,255,255,.06);">
          <div class="relative">
            <button @click="addMenuOpen = !addMenuOpen"
              class="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold text-white transition-all"
              style="background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.1);">
              <i class="fa-solid fa-plus text-xs"></i> Yangi slayd
            </button>
            <!-- Question type dropdown -->
            <transition name="scale">
              <div v-if="addMenuOpen"
                class="absolute left-0 top-11 w-56 rounded-2xl shadow-xl py-2 z-30"
                style="background:#1e1e30; border:1px solid rgba(255,255,255,.12);">
                <button v-for="qt in questionTypes" :key="qt.type"
                  @click="addQuestion(qt.type)"
                  class="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors"
                  style="color:rgba(255,255,255,.75);"
                  onmouseover="this.style.background='rgba(255,255,255,.06)'"
                  onmouseout="this.style.background=''">
                  <div :class="qt.iconBg" class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i :class="qt.icon" class="text-sm"></i>
                  </div>
                  <div>
                    <p class="font-medium text-white text-xs">{{ qt.label }}</p>
                    <p class="text-[10px]" style="color:rgba(255,255,255,.4);">{{ qt.desc }}</p>
                  </div>
                </button>
              </div>
            </transition>
          </div>
        </div>

        <!-- Slide thumbnails -->
        <div class="flex-1 overflow-y-auto dark-scroll p-2 space-y-1.5">
          <div v-if="questions.length === 0"
            class="text-center py-8 text-[11px]" style="color:rgba(255,255,255,.25);">
            <i class="fa-regular fa-rectangle-list text-2xl block mb-2 opacity-40"></i>
            Hali slaydlar yo'q
          </div>

          <button v-for="(q, i) in questions" :key="q._id || q.tempId"
            @click="selectedIndex = i"
            :class="['slide-thumb w-full text-left', selectedIndex === i ? 'active' : '']">
            <div class="aspect-video rounded-lg flex flex-col items-center justify-center p-2 text-center relative overflow-hidden"
                 style="background:#1a1033;">
              <i :class="questionTypeIcon(q.type)" class="text-base mb-1 opacity-70"></i>
              <p class="text-white/60 text-[9px] leading-tight font-medium line-clamp-2">
                {{ q.text || 'Nomsiz' }}
              </p>
              <div v-if="selectedIndex === i"
                class="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-400 rounded-full"></div>
            </div>
            <p class="text-white/30 text-[10px] font-medium mt-0.5 pl-1">{{ i + 1 }}</p>
          </button>
        </div>
      </aside>

      <!-- ── Center: slide canvas ── -->
      <main class="flex-1 flex flex-col overflow-hidden" style="background:#f1f0f5;">

        <!-- Empty state -->
        <div v-if="questions.length === 0"
          class="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div class="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
               style="background:rgba(103,80,164,.15);">
            <i class="fa-solid fa-layer-group text-3xl" style="color:#6750a4;"></i>
          </div>
          <h3 class="text-lg font-bold text-gray-700 mb-1">Hali slaydlar yo'q</h3>
          <p class="text-gray-400 text-sm mb-5">Birinchi savolingizni qo'shish uchun "+ Yangi slayd" tugmasini bosing</p>
        </div>

        <!-- Slide preview/editor -->
        <div v-else-if="activeQuestion" class="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto">
          <div class="w-full max-w-2xl bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">

            <!-- Slide top bar (mimics Mentimeter slide) -->
            <div class="px-6 pt-6 pb-3">
              <div class="flex items-center gap-2 mb-5">
                <div :class="questionTypeBg(activeQuestion.type)"
                  class="w-8 h-8 rounded-lg flex items-center justify-center">
                  <i :class="questionTypeIconColored(activeQuestion.type)" class="text-sm"></i>
                </div>
                <span class="text-sm font-semibold text-gray-500">{{ questionTypeLabel(activeQuestion.type) }}</span>
                <span class="text-gray-300 text-xs ml-auto">Slayd {{ selectedIndex + 1 }} / {{ questions.length }}</span>
              </div>

              <!-- Editable question text -->
              <textarea
                v-model="activeQuestion.text"
                placeholder="Savolingizni yozishni boshlang..."
                rows="2"
                class="w-full text-2xl font-bold text-gray-900 resize-none focus:outline-none bg-transparent border-none placeholder-gray-300 leading-snug"
                @input="markDirty"
              />
            </div>

            <!-- Divider -->
            <div class="h-px bg-gray-100 mx-6"></div>

            <!-- Answer area -->
            <div class="px-6 py-5">

              <!-- Multiple Choice / Quiz options -->
              <div v-if="activeQuestion.type === 'multiple_choice' || activeQuestion.type === 'quiz'"
                class="space-y-3">
                <div v-for="(option, oi) in activeQuestion.options" :key="option.id"
                  class="flex items-center gap-3 group">
                  <!-- Color strip -->
                  <div class="w-1.5 h-10 rounded-full flex-shrink-0"
                    :style="{ backgroundColor: optionColors[oi % optionColors.length] }"></div>
                  <!-- Input -->
                  <input v-model="option.text" :placeholder="`Option ${oi + 1}`"
                    class="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 text-sm
                           focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition-all"
                    @input="markDirty" />
                  <!-- Quiz correct toggle -->
                  <button v-if="activeQuestion.type === 'quiz'"
                    @click="toggleCorrect(oi)"
                    :class="option.isCorrect ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'"
                    class="w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 transition-all">
                    <i class="fa-solid fa-check text-[11px]"></i>
                  </button>
                  <!-- Remove -->
                  <button @click="removeOption(oi)"
                    class="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all p-1 flex-shrink-0">
                    <i class="fa-solid fa-xmark text-sm"></i>
                  </button>
                </div>
                <button @click="addOption"
                  class="flex items-center gap-2 text-sm font-medium transition-colors mt-2"
                  style="color:#6750a4;">
                  <i class="fa-solid fa-plus text-xs"></i> Variant qo'shish
                </button>
              </div>

              <!-- Open text -->
              <div v-else-if="activeQuestion.type === 'open_text'"
                class="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center">
                <i class="fa-solid fa-pen-nib text-emerald-300 text-3xl mb-3 block"></i>
                <p class="text-gray-400 text-sm font-medium">Ishtirokchilar bu yerga javoblarini yozadilar</p>
              </div>

              <!-- Word cloud -->
              <div v-else-if="activeQuestion.type === 'word_cloud'"
                class="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center">
                <div class="flex flex-wrap justify-center gap-2 mb-3">
                  <span v-for="(w, wi) in ['ideas', 'words', 'cloud', 'live']" :key="wi"
                    class="px-3 py-1 rounded-full text-white font-bold text-sm"
                    :style="{ backgroundColor: optionColors[wi % optionColors.length] }">
                    {{ w }}
                  </span>
                </div>
                <p class="text-gray-400 text-sm font-medium">Ishtirokchilar jonli so'z bulutin hosil qiluvchi so'zlarni yuboradilar</p>
              </div>

              <!-- Rating -->
              <div v-else-if="activeQuestion.type === 'rating'"
                class="text-center py-4">
                <div class="flex justify-center gap-3 mb-3">
                  <i v-for="n in 5" :key="n" class="fa-solid fa-star text-4xl text-amber-300"></i>
                </div>
                <p class="text-gray-400 text-sm font-medium">Ishtirokchilar 1 dan 5 yulduzgacha baholaydi</p>
              </div>

            </div>
          </div>
        </div>
      </main>

      <!-- ── Right: settings panel (white) ── -->
      <aside class="flex-shrink-0 bg-white border-l border-gray-200 flex flex-col overflow-hidden" style="width:272px;">
        <div class="p-4 border-b border-gray-100">
          <h3 class="font-bold text-gray-800 text-sm">Slayd</h3>
        </div>

        <div v-if="activeQuestion" class="flex-1 overflow-y-auto p-4 space-y-5">

          <!-- Question type selector -->
          <div>
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Savol turi</p>
            <div class="relative">
              <div class="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 cursor-pointer hover:border-gray-300 transition-colors"
                   @click="typeMenuOpen = !typeMenuOpen">
                <div :class="questionTypeBg(activeQuestion.type)"
                  class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i :class="questionTypeIconColored(activeQuestion.type)" class="text-sm"></i>
                </div>
                <span class="flex-1 text-sm font-semibold text-gray-700">{{ questionTypeLabel(activeQuestion.type) }}</span>
                <i class="fa-solid fa-chevron-down text-gray-400 text-xs transition-transform"
                   :class="typeMenuOpen ? 'rotate-180' : ''"></i>
              </div>
              <!-- Type dropdown -->
              <transition name="scale">
                <div v-if="typeMenuOpen"
                  class="absolute left-0 right-0 top-14 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-20">
                  <button v-for="qt in questionTypes" :key="qt.type"
                    @click="changeType(qt.type)"
                    class="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <div :class="qt.iconBg" class="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i :class="qt.icon" class="text-xs"></i>
                    </div>
                    <span class="font-medium">{{ qt.label }}</span>
                    <i v-if="activeQuestion.type === qt.type" class="fa-solid fa-check text-primary-500 ml-auto text-xs"></i>
                  </button>
                </div>
              </transition>
            </div>
          </div>

          <!-- Timer -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <i class="fa-solid fa-stopwatch text-gray-300"></i> Hisoblagich
              </p>
              <div class="relative cursor-pointer"
                @click="activeQuestion.timer.enabled = !activeQuestion.timer.enabled; markDirty()">
                <div :class="activeQuestion.timer?.enabled ? 'bg-primary-600' : 'bg-gray-300'"
                  class="w-10 h-5 rounded-full transition-colors">
                  <div :class="activeQuestion.timer?.enabled ? 'translate-x-5' : 'translate-x-0.5'"
                    class="w-4 h-4 bg-white rounded-full shadow transform transition-transform absolute top-0.5"></div>
                </div>
              </div>
            </div>
            <div v-if="activeQuestion.timer?.enabled" class="flex items-center gap-2">
              <input v-model.number="activeQuestion.timer.duration" type="number" min="5" max="300"
                class="flex-1 px-3 py-2 text-sm text-center border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-primary-200"
                @change="markDirty" />
              <span class="text-sm text-gray-500 font-medium">soniya</span>
            </div>
          </div>

          <!-- Delete slide -->
          <div class="pt-2 border-t border-gray-100">
            <button @click="removeQuestion(selectedIndex)"
              class="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold
                     text-red-500 border border-red-100 bg-red-50 hover:bg-red-100 transition-colors">
              <i class="fa-solid fa-trash-can"></i> Slaydni o'chirish
            </button>
          </div>
        </div>

        <!-- No slide selected -->
        <div v-else class="flex-1 flex items-center justify-center">
          <p class="text-gray-400 text-sm text-center px-4">
            <i class="fa-regular fa-rectangle-list text-2xl block mb-2 text-gray-300"></i>
            Sozlamalarni tahrirlash uchun slaydni tanlang
          </p>
        </div>

        <!-- Session settings at bottom -->
        <div class="p-4 border-t border-gray-100 space-y-3">
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Sessiya sozlamalari</p>
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600 flex items-center gap-1.5">
              <i class="fa-solid fa-door-open text-gray-400 text-xs"></i> Kech qo'shilishga ruxsat
            </span>
            <div class="relative cursor-pointer"
              @click="form.settings.allowLateJoin = !form.settings.allowLateJoin">
              <div :class="form.settings.allowLateJoin ? 'bg-primary-600' : 'bg-gray-300'"
                class="w-10 h-5 rounded-full transition-colors">
                <div :class="form.settings.allowLateJoin ? 'translate-x-5' : 'translate-x-0.5'"
                  class="w-4 h-4 bg-white rounded-full shadow transform transition-transform absolute top-0.5"></div>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600 flex items-center gap-1.5">
              <i class="fa-solid fa-eye text-gray-400 text-xs"></i> Natijalarni ko'rsatish
            </span>
            <div class="relative cursor-pointer"
              @click="form.settings.showResults = !form.settings.showResults">
              <div :class="form.settings.showResults ? 'bg-primary-600' : 'bg-gray-300'"
                class="w-10 h-5 rounded-full transition-colors">
                <div :class="form.settings.showResults ? 'translate-x-5' : 'translate-x-0.5'"
                  class="w-4 h-4 bg-white rounded-full shadow transform transition-transform absolute top-0.5"></div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSessionStore } from '@/stores/session';
import { toast } from 'vue3-toastify';

const route = useRoute();
const router = useRouter();
const sessionStore = useSessionStore();

const isEditing = computed(() => !!route.params.id && route.name === 'edit-session');
const saving = ref(false);
const addMenuOpen = ref(false);
const typeMenuOpen = ref(false);
const sessionId = ref(null);
const questions = ref([]);
const selectedIndex = ref(-1);
const isDirty = ref(false);

const form = reactive({
  title: '',
  description: '',
  settings: { allowLateJoin: true, showResults: true },
});

const activeQuestion = computed(() =>
  selectedIndex.value >= 0 ? questions.value[selectedIndex.value] : null
);

const optionColors = ['#6366f1','#8b5cf6','#ec4899','#f97316','#10b981','#3b82f6','#f59e0b','#ef4444'];

const questionTypes = [
  { type: 'multiple_choice', icon: 'fa-solid fa-chart-bar text-indigo-400', iconBg: 'bg-indigo-500/20', label: 'Ko\'p Tanlovli', desc: 'Ustunli grafik natijalari' },
  { type: 'open_text',       icon: 'fa-solid fa-pen-nib text-emerald-400',  iconBg: 'bg-emerald-500/20', label: 'Ochiq Matn',     desc: 'Yozma javoblar' },
  { type: 'word_cloud',      icon: 'fa-solid fa-cloud text-sky-400',        iconBg: 'bg-sky-500/20',     label: 'So\'z Bulutu',   desc: 'Jonli so\'z ko\'rinishi' },
  { type: 'rating',          icon: 'fa-solid fa-star text-amber-400',       iconBg: 'bg-amber-500/20',   label: 'Baholash',       desc: '1-5 yulduz shkala' },
  { type: 'quiz',            icon: 'fa-solid fa-bullseye text-rose-400',    iconBg: 'bg-rose-500/20',    label: 'Viktorina',      desc: 'To\'g\'ri/noto\'g\'ri javoblar' },
];

const questionTypeIcon = (type) => ({
  multiple_choice: 'fa-solid fa-chart-bar text-indigo-300',
  open_text:       'fa-solid fa-pen-nib text-emerald-300',
  word_cloud:      'fa-solid fa-cloud text-sky-300',
  rating:          'fa-solid fa-star text-amber-300',
  quiz:            'fa-solid fa-bullseye text-rose-300',
}[type] || 'fa-solid fa-circle-question text-white/40');

const questionTypeIconColored = (type) => ({
  multiple_choice: 'fa-solid fa-chart-bar text-indigo-500',
  open_text:       'fa-solid fa-pen-nib text-emerald-500',
  word_cloud:      'fa-solid fa-cloud text-sky-500',
  rating:          'fa-solid fa-star text-amber-500',
  quiz:            'fa-solid fa-bullseye text-rose-500',
}[type] || 'fa-solid fa-circle-question text-gray-400');

const questionTypeBg = (type) => ({
  multiple_choice: 'bg-indigo-50',
  open_text:       'bg-emerald-50',
  word_cloud:      'bg-sky-50',
  rating:          'bg-amber-50',
  quiz:            'bg-rose-50',
}[type] || 'bg-gray-100');

const questionTypeLabel = (type) => ({
  multiple_choice: 'Ko\'p Tanlovli',
  open_text:       'Ochiq Matn',
  word_cloud:      'So\'z Bulutu',
  rating:          'Baholash',
  quiz:            'Viktorina',
}[type] || type);

const markDirty = () => { isDirty.value = true; };

const addQuestion = async (type) => {
  addMenuOpen.value = false;
  const newQ = {
    tempId: Date.now().toString(),
    type,
    text: '',
    options: ['multiple_choice', 'quiz'].includes(type)
      ? [
          { id: '1', text: '', isCorrect: false },
          { id: '2', text: '', isCorrect: false },
          { id: '3', text: '', isCorrect: false },
        ]
      : [],
    timer: { enabled: false, duration: 30 },
  };
  if (sessionId.value) {
    const saved = await sessionStore.addQuestion(sessionId.value, newQ);
    questions.value.push(saved);
  } else {
    questions.value.push(newQ);
  }
  selectedIndex.value = questions.value.length - 1;
};

const removeQuestion = async (index) => {
  if (questions.value.length === 0) return;
  const q = questions.value[index];
  if (q._id) await sessionStore.deleteQuestion(q._id);
  questions.value.splice(index, 1);
  if (selectedIndex.value >= questions.value.length) {
    selectedIndex.value = questions.value.length - 1;
  }
};

const changeType = (type) => {
  typeMenuOpen.value = false;
  if (!activeQuestion.value) return;
  activeQuestion.value.type = type;
  if (['multiple_choice', 'quiz'].includes(type) && !activeQuestion.value.options?.length) {
    activeQuestion.value.options = [
      { id: '1', text: '', isCorrect: false },
      { id: '2', text: '', isCorrect: false },
      { id: '3', text: '', isCorrect: false },
    ];
  }
  markDirty();
};

const addOption = () => {
  if (!activeQuestion.value) return;
  const id = Date.now().toString();
  activeQuestion.value.options.push({ id, text: '', isCorrect: false });
  markDirty();
};

const removeOption = (index) => {
  if (!activeQuestion.value || activeQuestion.value.options.length <= 2) return;
  activeQuestion.value.options.splice(index, 1);
  markDirty();
};

const toggleCorrect = (index) => {
  if (!activeQuestion.value) return;
  activeQuestion.value.options.forEach((o, i) => { o.isCorrect = i === index; });
  markDirty();
};

const saveSession = async () => {
  saving.value = true;
  try {
    if (isEditing.value && sessionId.value) {
      await sessionStore.updateSession(sessionId.value, {
        title: form.title,
        description: form.description,
        settings: form.settings,
      });
      // Update existing questions
      for (const q of questions.value) {
        if (q._id) {
          await sessionStore.updateQuestion(q._id, {
            text: q.text,
            options: q.options,
            timer: q.timer,
            type: q.type,
          });
        }
      }
      toast.success('Sessiya saqlandi!');
      isDirty.value = false;
    } else {
      const session = await sessionStore.createSession({
        title: form.title,
        description: form.description,
        settings: form.settings,
      });
      sessionId.value = session._id;
      for (const q of questions.value) {
        if (!q._id) await sessionStore.addQuestion(session._id, q);
      }
      router.push(`/sessions/${session._id}/live`);
    }
  } finally {
    saving.value = false;
  }
};

onMounted(async () => {
  if (isEditing.value) {
    const session = await sessionStore.fetchSession(route.params.id);
    sessionId.value = session._id;
    form.title = session.title;
    form.description = session.description || '';
    form.settings = { ...session.settings };
    questions.value = session.questions || [];
    if (questions.value.length > 0) selectedIndex.value = 0;
  }
});
</script>
