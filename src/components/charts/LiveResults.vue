<template>
  <div class="w-full">
    <!-- Multiple Choice / Quiz: Bar chart -->
    <div v-if="question.type === 'multiple_choice' || question.type === 'quiz'">
      <div class="space-y-3">
        <div v-for="option in question.options" :key="option.id" class="group">
          <div class="flex items-center justify-between mb-1">
            <div class="flex items-center gap-2">
              <span v-if="question.type === 'quiz'"
                :class="option.isCorrect ? 'text-green-400' : 'text-white/60'"
                class="text-sm font-bold">
                {{ option.isCorrect ? '✓' : '✗' }}
              </span>
              <span class="text-white/90 text-sm font-medium">{{ option.text }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-white/60 text-sm">{{ getCount(option.id) }}</span>
              <span class="text-white font-bold text-sm">{{ getPercent(option.id) }}%</span>
            </div>
          </div>
          <div class="h-10 bg-white/10 rounded-xl overflow-hidden">
            <div
              :style="{ width: getPercent(option.id) + '%' }"
              :class="[
                'h-full rounded-xl progress-bar flex items-center px-3',
                question.type === 'quiz'
                  ? option.isCorrect ? 'bg-green-500' : 'bg-red-400/70'
                  : optionColors[question.options.indexOf(option) % optionColors.length]
              ]">
              <span v-if="getPercent(option.id) > 15" class="text-white text-xs font-bold truncate">
                {{ option.text }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Rating: Star display -->
    <div v-else-if="question.type === 'rating'" class="text-center">
      <div class="text-6xl font-black text-white mb-2">{{ avgRating }}</div>
      <div class="flex justify-center gap-2 mb-4">
        <span v-for="n in 5" :key="n" class="text-3xl">
          {{ n <= Math.round(avgRating) ? '⭐' : '☆' }}
        </span>
      </div>
      <p class="text-white/60 text-sm">Average rating from {{ totalRatings }} responses</p>

      <!-- Distribution bars -->
      <div class="space-y-2 mt-4">
        <div v-for="n in [5, 4, 3, 2, 1]" :key="n" class="flex items-center gap-3">
          <span class="text-white/70 text-sm w-4 text-right">{{ n }}</span>
          <div class="flex-1 h-6 bg-white/10 rounded-full overflow-hidden">
            <div class="h-full bg-yellow-400 rounded-full progress-bar"
              :style="{ width: getRatingPercent(n) + '%' }"></div>
          </div>
          <span class="text-white/60 text-xs w-6">{{ getRatingCount(n) }}</span>
        </div>
      </div>
    </div>

    <!-- Word cloud / Open text -->
    <div v-else-if="question.type === 'word_cloud' || question.type === 'open_text'">
      <!-- Word cloud: positioned words, no overlap -->
      <div v-if="question.type === 'word_cloud'"
        ref="cloudRef"
        class="relative w-full rounded-2xl overflow-hidden"
        style="height:300px; background:rgba(255,255,255,.04);">
        <transition-group name="fade">
          <span v-for="item in placedWords" :key="item.word"
            class="absolute font-bold cursor-default select-none leading-none transition-all duration-700"
            :style="{
              left: item.x + 'px',
              top: item.y + 'px',
              fontSize: item.size + 'px',
              color: item.color,
              fontWeight: item.size > 36 ? 800 : item.size > 24 ? 700 : 600,
            }">
            {{ item.word }}
          </span>
        </transition-group>
        <p v-if="placedWords.length === 0"
          class="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
          Waiting for responses...
        </p>
      </div>

      <!-- Open text: response list -->
      <div v-else class="space-y-2 max-h-48 overflow-y-auto dark-scroll">
        <div v-for="(text, ti) in (results?.texts || [])" :key="ti"
          class="flex items-start gap-3 px-4 py-3 rounded-xl"
          style="background:rgba(255,255,255,.05);">
          <i class="fa-solid fa-quote-left text-violet-400/50 mt-0.5 flex-shrink-0 text-xs"></i>
          <span class="text-sm text-white/75">{{ text }}</span>
        </div>
        <p v-if="!(results?.texts?.length)" class="text-white/40 text-sm text-center py-4">
          Waiting for responses...
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, nextTick, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  question: { type: Object, required: true },
  results:  { type: Object, default: null },
});

const cloudRef = ref(null);
const placedWords = ref([]);

const optionColors = [
  'bg-blue-500', 'bg-purple-500', 'bg-pink-500',
  'bg-orange-500', 'bg-green-500', 'bg-cyan-500',
];

// Mentimeter-style: blue + red palette
const palette = [
  '#5765f2', '#e05c5c', '#9b59b6',
  '#5765f2', '#e05c5c', '#3b82f6',
  '#e05c5c', '#5765f2', '#8b5cf6',
  '#e05c5c', '#5765f2', '#ec4899',
];

const totalResponses = computed(() => props.results?.totalResponses || 0);

const getCount = (optionId) => {
  if (!props.results?.counts) return 0;
  const c = props.results.counts;
  return (typeof c.get === 'function' ? c.get(optionId) : c[optionId]) || 0;
};
const getPercent = (optionId) => {
  if (!totalResponses.value) return 0;
  return Math.round((getCount(optionId) / totalResponses.value) * 100);
};

// Rating
const ratings = computed(() => props.results?.ratings || []);
const totalRatings = computed(() => ratings.value.length);
const avgRating = computed(() => {
  if (!totalRatings.value) return 0;
  return (ratings.value.reduce((a, b) => a + b, 0) / totalRatings.value).toFixed(1);
});
const getRatingCount = (n) => ratings.value.filter(r => r === n).length;
const getRatingPercent = (n) =>
  totalRatings.value ? Math.round((getRatingCount(n) / totalRatings.value) * 100) : 0;

// Word frequency — har bir yuborilgan xabar yaxlit hisoblanadi (bo'linmaydi)
const wordFreq = computed(() => {
  const freq = {};
  (props.results?.texts || []).forEach(t => {
    const phrase = t.trim().toLowerCase();
    if (phrase.length > 0) freq[phrase] = (freq[phrase] || 0) + 1;
  });
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([word, count], idx, arr) => ({ word, count, rank: idx, total: arr.length }));
});

// Rank-based size: top word biggest, last word smallest — regardless of actual count
const rankToSize = (rank, total) => {
  const MIN = 13, MAX = 48;
  if (total <= 1) return MAX;
  return Math.round(MAX - (rank / (total - 1)) * (MAX - MIN));
};

// Place words without overlap using Archimedean spiral
const buildCloud = () => {
  const container = cloudRef.value;
  if (!container) return;
  if (!wordFreq.value.length) { placedWords.value = []; return; }

  const W = container.offsetWidth;
  const H = container.offsetHeight;
  if (!W || !H) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const boxes = [];
  const result = [];
  const cx = W / 2;
  const cy = H / 2;
  const PAD_X = 22; // horizontal gap between words
  const PAD_Y = 14; // vertical gap between words

  wordFreq.value.forEach(({ word, rank, total }, idx) => {
    const size = rankToSize(rank, total);
    ctx.font = `800 ${size}px Inter, system-ui, sans-serif`;
    const tw = ctx.measureText(word).width + 2;
    const th = size * 1.2;

    let placed = false;
    // Spiral: start tight, expand outward
    for (let r = 0; r <= Math.max(W, H) * 0.7; r += 3) {
      const steps = Math.max(12, Math.round(2 * Math.PI * Math.max(r, 1) / 8));
      for (let s = 0; s < steps; s++) {
        const angle = (s / steps) * Math.PI * 2;
        const x = Math.round(cx + r * Math.cos(angle) - tw / 2);
        const y = Math.round(cy + r * Math.sin(angle) - th / 2);

        // Stay inside container with margin
        if (x < 8 || y < 6 || x + tw > W - 8 || y + th > H - 6) continue;

        const overlaps = boxes.some(b =>
          x < b.x + b.w + PAD_X &&
          x + tw + PAD_X > b.x &&
          y < b.y + b.h + PAD_Y &&
          y + th + PAD_Y > b.y
        );

        if (!overlaps) {
          boxes.push({ x, y, w: tw, h: th });
          result.push({ word, x, y, size, color: palette[idx % palette.length] });
          placed = true;
          break;
        }
      }
      if (placed) break;
    }
  });

  placedWords.value = result;
};

watch(wordFreq, () => nextTick(buildCloud));

let ro;
onMounted(() => {
  nextTick(buildCloud);
  if (cloudRef.value && window.ResizeObserver) {
    ro = new ResizeObserver(() => nextTick(buildCloud));
    ro.observe(cloudRef.value);
  }
});
onUnmounted(() => ro?.disconnect());
</script>
