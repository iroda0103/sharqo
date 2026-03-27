<template>
  <div class="rounded-2xl p-4 transition-colors"
       style="border:1px solid rgba(255,255,255,.08); background:rgba(255,255,255,.03);">
    <!-- Header -->
    <div class="flex items-center gap-3 mb-3">
      <span class="w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold flex-shrink-0"
            style="background:rgba(124,58,237,.2); color:#c4b5fd;">
        {{ index + 1 }}
      </span>
      <div :class="typeIconBg" class="w-8 h-8 rounded-xl flex items-center justify-center">
        <i :class="typeIconClass" class="text-sm"></i>
      </div>
      <span class="text-sm font-semibold" style="color:rgba(255,255,255,.6);">{{ typeLabel }}</span>
      <button @click="$emit('delete')" class="ml-auto transition-colors p-1"
              style="color:rgba(255,255,255,.2);" onmouseover="this.style.color='#f87171'" onmouseout="this.style.color='rgba(255,255,255,.2)'">
        <i class="fa-solid fa-xmark text-base"></i>
      </button>
    </div>

    <!-- Question text -->
    <textarea v-model="localQuestion.text" rows="2" placeholder="Type your question here..."
      class="w-full px-3 py-2.5 rounded-xl text-white text-sm focus:outline-none resize-none transition-all mb-3"
      style="background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.1); caret-color:#7c3aed;"
      @input="emitUpdate" />

    <!-- Options (multiple choice & quiz) -->
    <div v-if="hasOptions" class="space-y-2 mb-3">
      <div v-for="(option, i) in localQuestion.options" :key="option.id"
        class="flex items-center gap-2">
        <!-- Correct toggle for quiz -->
        <button v-if="localQuestion.type === 'quiz'"
          @click="toggleCorrect(i)"
          :class="option.isCorrect ? 'bg-green-500 text-white' : ''"
          :style="option.isCorrect ? '' : 'background:rgba(255,255,255,.1); color:rgba(255,255,255,.3);'"
          class="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs transition-all hover:scale-110">
          <i class="fa-solid fa-check text-[10px]"></i>
        </button>
        <div v-else class="w-6 h-6 rounded flex-shrink-0 flex items-center justify-center"
             style="background:rgba(255,255,255,.08);">
          <i class="fa-solid fa-grip-dots text-[10px]" style="color:rgba(255,255,255,.3);"></i>
        </div>

        <input v-model="option.text" type="text" :placeholder="`Option ${i + 1}`"
          class="flex-1 px-3 py-2 text-sm text-white rounded-xl focus:outline-none transition-all"
          style="background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.1); caret-color:#7c3aed;"
          @input="emitUpdate" />

        <button @click="removeOption(i)" class="transition-colors p-1"
                style="color:rgba(255,255,255,.2);" onmouseover="this.style.color='#f87171'" onmouseout="this.style.color='rgba(255,255,255,.2)'">
          <i class="fa-solid fa-xmark text-sm"></i>
        </button>
      </div>

      <button @click="addOption"
        class="text-sm font-medium flex items-center gap-1.5 transition-colors"
        style="color:#a78bfa;">
        <i class="fa-solid fa-plus text-xs"></i> Add option
      </button>
    </div>

    <!-- Timer toggle -->
    <div class="flex items-center gap-3 pt-2" style="border-top:1px solid rgba(255,255,255,.07);">
      <label class="flex items-center gap-2 cursor-pointer">
        <div class="relative"
          @click="localQuestion.timer.enabled = !localQuestion.timer.enabled; emitUpdate()">
          <div :class="localQuestion.timer.enabled ? 'bg-primary-600' : ''"
            class="w-8 h-4 rounded-full transition-colors cursor-pointer"
            :style="localQuestion.timer.enabled ? '' : 'background:rgba(255,255,255,.15)'">
            <div :class="localQuestion.timer.enabled ? 'translate-x-4' : 'translate-x-0.5'"
              class="w-3 h-3 bg-white rounded-full shadow transform transition-transform absolute top-0.5"></div>
          </div>
        </div>
        <span class="text-xs flex items-center gap-1" style="color:rgba(255,255,255,.5);">
          <i class="fa-solid fa-stopwatch" style="color:rgba(255,255,255,.3);"></i> Timer
        </span>
      </label>

      <div v-if="localQuestion.timer.enabled" class="flex items-center gap-1">
        <input v-model.number="localQuestion.timer.duration" type="number" min="5" max="300"
          class="w-16 px-2 py-1 text-xs text-center text-white rounded-lg focus:outline-none transition-all"
          style="background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.15);"
          @input="emitUpdate" />
        <span class="text-xs" style="color:rgba(255,255,255,.35);">sec</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue';

const props = defineProps({
  question: { type: Object, required: true },
  index: { type: Number, required: true },
});
const emit = defineEmits(['update', 'delete']);

const localQuestion = reactive({
  ...props.question,
  options: props.question.options ? [...props.question.options.map(o => ({ ...o }))] : [],
  timer: { ...props.question.timer || { enabled: false, duration: 30 } },
});

const hasOptions = computed(() =>
  ['multiple_choice', 'quiz'].includes(localQuestion.type)
);

const typeIconClass = computed(() => ({
  multiple_choice: 'fa-solid fa-chart-bar text-indigo-400',
  open_text:       'fa-solid fa-pen-nib text-emerald-400',
  word_cloud:      'fa-solid fa-cloud text-sky-400',
  rating:          'fa-solid fa-star text-amber-400',
  quiz:            'fa-solid fa-bullseye text-rose-400',
}[localQuestion.type] || 'fa-solid fa-circle-question text-white/30'));

const typeIconBg = computed(() => ({
  multiple_choice: 'bg-indigo-500/20',
  open_text:       'bg-emerald-500/20',
  word_cloud:      'bg-sky-500/20',
  rating:          'bg-amber-500/20',
  quiz:            'bg-rose-500/20',
}[localQuestion.type] || 'bg-white/10'));

const typeLabel = computed(() => ({
  multiple_choice: 'Multiple Choice',
  open_text:       'Open Text',
  word_cloud:      'Word Cloud',
  rating:          'Rating',
  quiz:            'Quiz',
}[localQuestion.type] || localQuestion.type));

const emitUpdate = () => {
  emit('update', {
    text: localQuestion.text,
    options: localQuestion.options,
    timer: localQuestion.timer,
  });
};

const addOption = () => {
  localQuestion.options.push({ id: Date.now().toString(), text: '', isCorrect: false });
  emitUpdate();
};

const removeOption = (index) => {
  if (localQuestion.options.length > 2) {
    localQuestion.options.splice(index, 1);
    emitUpdate();
  }
};

const toggleCorrect = (index) => {
  localQuestion.options.forEach((o, i) => { o.isCorrect = i === index; });
  emitUpdate();
};
</script>
