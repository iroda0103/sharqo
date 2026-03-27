<template>
  <div class="min-h-screen bg-gradient-hero flex items-center justify-center text-white text-center p-6">
    <div>
      <i class="fa-solid fa-triangle-exclamation text-8xl text-white/20 mb-6 block fa-beat"
         style="--fa-beat-scale:1.05; --fa-animation-duration:2s"></i>
      <div class="text-9xl font-black mb-4 opacity-10">404</div>
      <h1 class="text-4xl font-bold mb-4">Sahifa topilmadi</h1>
      <p class="text-white/60 mb-8">Siz qidirayotgan sahifa mavjud emas.</p>
      <div class="flex gap-4 justify-center">
        <router-link to="/"
          class="btn bg-white text-primary-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-100">
          <i class="fa-solid fa-house mr-2"></i>Bosh sahifaga
        </router-link>
        <router-link to="/join"
          class="btn glass text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20">
          <i class="fa-solid fa-right-to-bracket mr-2"></i>Sessiyaga Qo'shilish
        </router-link>
      </div>
    </div>
  </div>
</template>
