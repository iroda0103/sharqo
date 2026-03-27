<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="$emit('cancel')"></div>

      <transition name="scale" appear>
        <div class="relative rounded-2xl shadow-2xl w-full max-w-md p-6 z-10"
             style="background:#1e1e30; border:1px solid rgba(255,255,255,.1);">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
               style="background:rgba(239,68,68,.15);">
            <i class="fa-solid fa-triangle-exclamation text-red-400 text-2xl fa-bounce"></i>
          </div>

          <h3 class="text-xl font-bold text-white text-center mb-2">{{ title }}</h3>
          <p class="text-center mb-6" style="color:rgba(255,255,255,.5);">{{ message }}</p>

          <div class="flex gap-3">
            <button @click="$emit('cancel')"
              class="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style="background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.1); color:rgba(255,255,255,.6);">
              <i class="fa-solid fa-xmark"></i>Bekor qilish
            </button>
            <button @click="$emit('confirm')"
              class="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
              style="background:rgba(239,68,68,.8); border:1px solid rgba(239,68,68,.4);">
              <i class="fa-solid fa-trash-can"></i>{{ confirmLabel || 'Tasdiqlash' }}
            </button>
          </div>
        </div>
      </transition>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({ title: String, message: String, confirmLabel: String, confirmClass: String });
defineEmits(['confirm', 'cancel']);
</script>
