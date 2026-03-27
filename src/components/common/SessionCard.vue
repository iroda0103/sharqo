<template>
  <div class="rounded-xl hover:-translate-y-0.5 transition-all duration-200 group"
       style="background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);">
    <div class="p-4">
      <!-- Header row -->
      <div class="flex items-start justify-between gap-2 mb-2.5">
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-white text-sm truncate">{{ session.title }}</h3>
          <p v-if="session.description" class="text-xs truncate mt-0.5" style="color:rgba(255,255,255,.35);">
            {{ session.description }}
          </p>
        </div>
        <span class="flex-shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
              :style="statusStyle">
          <i v-if="session.status === 'active'"
             class="fa-solid fa-circle text-[6px] fa-beat" style="--fa-beat-scale:1.5"></i>
          <i v-else-if="session.status === 'draft'" class="fa-solid fa-pen-to-square text-[9px]"></i>
          <i v-else-if="session.status === 'ended'" class="fa-solid fa-flag-checkered text-[9px]"></i>
          {{ statusLabel }}
        </span>
      </div>

      <!-- Session code -->
      <div class="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 mb-3"
           style="background:rgba(124,58,237,.1); border:1px solid rgba(124,58,237,.2);">
        <i class="fa-solid fa-hashtag text-violet-400 text-xs"></i>
        <span class="font-mono font-bold text-violet-300 text-sm tracking-widest flex-1">
          {{ session.code }}
        </span>
        <button @click.stop="copyCode"
          class="transition-colors p-0.5 rounded"
          style="color:rgba(255,255,255,.3);"
          title="Copy code">
          <i class="fa-regular fa-copy text-xs"></i>
        </button>
      </div>

      <!-- Meta info -->
      <div class="flex items-center gap-3 text-xs mb-3" style="color:rgba(255,255,255,.35);">
        <span class="flex items-center gap-1">
          <i class="fa-solid fa-circle-question text-[10px]"></i>
          {{ session.questions?.length || 0 }}
        </span>
        <span class="flex items-center gap-1">
          <i class="fa-solid fa-users text-[10px]"></i>
          {{ session.participants?.length || 0 }}
        </span>
        <span class="flex items-center gap-1 ml-auto">
          <i class="fa-regular fa-clock text-[10px]"></i>
          {{ formatDate(session.createdAt) }}
        </span>
      </div>

      <!-- Actions -->
      <div class="flex gap-1.5 pt-2.5" style="border-top:1px solid rgba(255,255,255,.07);">

        <!-- Active: Go Live + End -->
        <template v-if="session.status === 'active'">
          <router-link :to="`/sessions/${session._id}/live`"
            class="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-all"
            style="background:#16a34a;">
            <i class="fa-solid fa-circle fa-beat text-white text-[7px]" style="--fa-beat-scale:1.5"></i>
            Jonli
          </router-link>
          <button @click="$emit('end', session)"
            class="flex items-center justify-center py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all"
            style="background:rgba(239,68,68,.15); border:1px solid rgba(239,68,68,.25); color:#f87171;">
            <i class="fa-solid fa-stop text-[10px]"></i>
          </button>
        </template>

        <!-- Draft: Launch button -->
        <button v-else-if="session.status === 'draft'"
          @click="$emit('launch', session)"
          :disabled="launching"
          class="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-primary-600 hover:bg-primary-500 transition-all disabled:opacity-60">
          <i class="fa-solid fa-rocket text-[10px]"></i>
          Ishga tushurish
        </button>

        <!-- Ended: Relaunch + Results -->
        <template v-else-if="session.status === 'ended'">
          <button @click="$emit('launch', session)"
            class="flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold text-white transition-all"
            style="background:#6750a4;">
            <i class="fa-solid fa-rocket text-[10px]"></i>
          </button>
          <router-link :to="`/sessions/${session._id}/results`"
            class="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style="background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.7);">
            <i class="fa-solid fa-chart-bar text-[10px]"></i>
            Natijalar
          </router-link>
        </template>

        <!-- Edit -->
        <router-link :to="`/sessions/${session._id}/edit`"
          class="flex items-center justify-center py-1.5 px-2.5 rounded-lg transition-all"
          style="background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08); color:rgba(255,255,255,.5);"
          title="Tahrirlash">
          <i class="fa-solid fa-pen text-[10px]"></i>
        </router-link>

        <!-- Results icon (active/draft only) -->
        <router-link v-if="session.status === 'active' || session.status === 'draft'" :to="`/sessions/${session._id}/results`"
          class="flex items-center justify-center py-1.5 px-2.5 rounded-lg transition-all"
          style="background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08); color:rgba(255,255,255,.5);"
          title="Natijalar">
          <i class="fa-solid fa-chart-pie text-[10px]"></i>
        </router-link>

        <!-- Delete -->
        <button @click="$emit('delete', session)"
          class="flex items-center justify-center py-1.5 px-2.5 rounded-lg transition-all text-red-400 hover:bg-red-500/10"
          style="background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08);"
          title="O'chirish">
          <i class="fa-solid fa-trash-can text-[10px]"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { toast } from 'vue3-toastify';

const launching = ref(false);

const props = defineProps({ session: { type: Object, required: true } });
defineEmits(['delete', 'launch', 'end']);

const statusStyle = computed(() => ({
  active: 'background:rgba(16,185,129,.15); color:#6ee7b7; border:1px solid rgba(16,185,129,.25);',
  draft:  'background:rgba(245,158,11,.15); color:#fcd34d; border:1px solid rgba(245,158,11,.25);',
  ended:  'background:rgba(255,255,255,.07); color:rgba(255,255,255,.45); border:1px solid rgba(255,255,255,.1);',
  paused: 'background:rgba(124,58,237,.15); color:#c4b5fd; border:1px solid rgba(124,58,237,.25);',
}[props.session.status] || 'background:rgba(255,255,255,.07); color:rgba(255,255,255,.4);'));

const statusLabel = computed(() => ({
  active: 'Faol',
  draft: 'Qoralama',
  ended: 'Tugatilgan',
  paused: 'To\'xtatilgan',
}[props.session.status] || props.session.status));

const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const copyCode = () => {
  navigator.clipboard.writeText(props.session.code);
  toast.success('Sessiya kodi nusxalandi!');
};
</script>
