<template>
  <div class="min-h-screen text-white overflow-hidden" style="background:#070712;">

    <!-- ── NAV ── -->
    <nav style="background:rgba(7,7,18,.8); border-bottom:1px solid rgba(255,255,255,.06);"
         class="sticky top-0 z-50 backdrop-blur-xl">
      <div class="page-container h-14 flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shadow-glow-sm">
            <i class="fa-solid fa-bolt text-white text-sm fa-beat" style="--fa-beat-scale:1.15"></i>
          </div>
          <span class="font-bold text-base tracking-tight">
            Sharq <span style="color:#a78bfa;">Mentimeter</span>
          </span>
        </div>
        <!-- Links -->
        <div class="hidden md:flex items-center gap-1">
          <a href="#features" class="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
             style="color:rgba(255,255,255,.5);"
             onmouseover="this.style.color='white'; this.style.background='rgba(255,255,255,.05)'"
             onmouseout="this.style.color='rgba(255,255,255,.5)'; this.style.background=''">Imkoniyatlar</a>
          <a href="#how" class="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
             style="color:rgba(255,255,255,.5);"
             onmouseover="this.style.color='white'; this.style.background='rgba(255,255,255,.05)'"
             onmouseout="this.style.color='rgba(255,255,255,.5)'; this.style.background=''">Qanday ishlaydi</a>
        </div>
        <!-- Auth -->
        <div class="flex items-center gap-2">
          <router-link to="/join"
            class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
            style="color:rgba(255,255,255,.6);"
            onmouseover="this.style.background='rgba(255,255,255,.06)'"
            onmouseout="this.style.background=''">
            <i class="fa-solid fa-right-to-bracket text-xs"></i>Qo'shilish
          </router-link>
          <router-link v-if="!authStore.isAuthenticated" to="/login"
            class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all border"
            style="background:rgba(255,255,255,.07); border-color:rgba(255,255,255,.12); color:rgba(255,255,255,.8);"
            onmouseover="this.style.background='rgba(255,255,255,.12)'"
            onmouseout="this.style.background='rgba(255,255,255,.07)'">
            Kirish
          </router-link>
          <router-link v-if="!authStore.isAuthenticated" to="/register"
            class="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-white transition-all"
            style="background:linear-gradient(135deg,#7c3aed,#6d28d9);">
            Boshlash
          </router-link>
          <router-link v-else to="/dashboard"
            class="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-white transition-all"
            style="background:linear-gradient(135deg,#7c3aed,#6d28d9);">
            <i class="fa-solid fa-gauge mr-1.5 text-xs"></i>Panel
          </router-link>
        </div>
      </div>
    </nav>

    <!-- ── HERO ── -->
    <section class="relative pt-20 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden">
      <!-- Background glows -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
           style="background:radial-gradient(ellipse at center, rgba(109,40,217,.18) 0%, transparent 70%);"></div>
      <div class="absolute top-32 left-1/4 w-64 h-64 rounded-full blur-3xl pointer-events-none"
           style="background:rgba(139,92,246,.08);"></div>
      <div class="absolute top-16 right-1/4 w-48 h-48 rounded-full blur-3xl pointer-events-none"
           style="background:rgba(59,130,246,.06);"></div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-7
                    border border-violet-500/25 bg-violet-500/10 text-violet-300">
          <i class="fa-solid fa-circle text-green-400 fa-beat" style="--fa-beat-scale:1.6; font-size:6px"></i>
          Sharq Universiteti uchun maxsus ishlab chiqilgan
        </div>

        <!-- Headline -->
        <h1 class="text-5xl sm:text-6xl lg:text-[72px] font-black mb-5 leading-[1.04] tracking-tight">
          Darslaringizni<br />
          <span style="background:linear-gradient(135deg,#a78bfa 0%,#818cf8 50%,#c084fc 100%);
                       -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;">
            Interaktiv Qiling
          </span>
        </h1>

        <!-- Sub -->
        <p class="text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed"
           style="color:rgba(255,255,255,.45);">
          Real vaqtda so'rovnomalar, viktorinalar va so'z bulutlari orqali talabalaringiz bilan bog'laning.
          Natijalar javob berilishi bilan darhol ekranda ko'rinadi.
        </p>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center items-center mb-14">
          <router-link to="/register"
            class="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white transition-all
                   hover:-translate-y-0.5 hover:shadow-lg"
            style="background:linear-gradient(135deg,#7c3aed,#6d28d9); box-shadow:0 4px 20px rgba(124,58,237,.35);">
            <i class="fa-solid fa-rocket text-xs"></i>Bepul Boshlash
          </router-link>
          <router-link to="/join"
            class="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm transition-all
                   border hover:bg-white/8"
            style="background:rgba(255,255,255,.04); border-color:rgba(255,255,255,.1); color:rgba(255,255,255,.75);">
            <i class="fa-solid fa-right-to-bracket text-xs"></i>Sessiyaga Qo'shilish
          </router-link>
        </div>

        <!-- Stats -->
        <div class="flex flex-wrap justify-center gap-8 sm:gap-12">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <p class="text-2xl sm:text-3xl font-black text-white">{{ stat.value }}</p>
            <p class="text-xs font-medium mt-0.5" style="color:rgba(255,255,255,.35);">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── PRODUCT MOCKUP ── -->
    <section class="pb-24">
      <div class="page-container">
        <!-- Browser chrome -->
        <div class="rounded-2xl overflow-hidden"
             style="background:#12121f; border:1px solid rgba(255,255,255,.08);
                    box-shadow:0 40px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04);">
          <!-- Tab bar -->
          <div class="flex items-center gap-3 px-4 py-3 border-b" style="border-color:rgba(255,255,255,.07);">
            <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full" style="background:rgba(239,68,68,.5);"></div>
              <div class="w-3 h-3 rounded-full" style="background:rgba(245,158,11,.5);"></div>
              <div class="w-3 h-3 rounded-full" style="background:rgba(34,197,94,.5);"></div>
            </div>
            <div class="flex-1 flex justify-center">
              <div class="flex items-center gap-2 px-4 py-1 rounded-md text-xs"
                   style="background:rgba(255,255,255,.06); color:rgba(255,255,255,.35); max-width:240px; width:100%;">
                <i class="fa-solid fa-lock text-green-400/70" style="font-size:9px;"></i>
                sharq.uz/live/ABC123
              </div>
            </div>
            <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold"
                 style="background:rgba(16,185,129,.15); color:#6ee7b7; border:1px solid rgba(16,185,129,.2);">
              <i class="fa-solid fa-circle fa-beat text-[7px]" style="--fa-beat-scale:1.5; color:#22c55e;"></i>
              Jonli efirda
            </div>
          </div>

          <!-- App content -->
          <div class="flex" style="min-height:340px;">
            <!-- Left sidebar: slide list -->
            <div class="w-40 flex-shrink-0 border-r p-2 space-y-1.5" style="background:#0d0d1a; border-color:rgba(255,255,255,.06);">
              <div v-for="(slide, i) in demoSlides" :key="i"
                class="rounded-lg overflow-hidden cursor-default aspect-video flex flex-col items-center justify-center p-1.5 relative"
                :style="i === 0
                  ? 'background:#1a1033; border:1.5px solid #7c3aed;'
                  : 'background:#12121f; border:1px solid rgba(255,255,255,.05);'">
                <i :class="slide.icon" class="text-xs mb-1 opacity-60"></i>
                <p class="text-white/40 text-[8px] leading-tight text-center line-clamp-2">{{ slide.label }}</p>
                <div v-if="i === 0" class="absolute top-1 right-1 w-1.5 h-1.5 bg-green-400 rounded-full"></div>
              </div>
            </div>

            <!-- Center: slide canvas -->
            <div class="flex-1 flex items-center justify-center p-8" style="background:#1a1033;">
              <div class="w-full max-w-lg">
                <!-- Question badge -->
                <div class="flex items-center gap-2 mb-4">
                  <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-indigo-500/20">
                    <i class="fa-solid fa-chart-bar text-indigo-400 text-xs"></i>
                  </div>
                  <span class="text-xs font-semibold text-white/40 uppercase tracking-wide">Ko'p tanlovli · 1 / 3</span>
                </div>
                <!-- Question text -->
                <h3 class="text-xl font-bold text-white mb-5">Qaysi texnologiyani ko'proq ishlatamiz?</h3>
                <!-- Bar chart results -->
                <div class="space-y-3">
                  <div v-for="(opt, i) in demoOptions" :key="i" class="flex items-center gap-3">
                    <span class="text-white/60 text-xs w-24 truncate">{{ opt.label }}</span>
                    <div class="flex-1 h-7 rounded-lg overflow-hidden" style="background:rgba(255,255,255,.06);">
                      <div class="h-full rounded-lg flex items-center px-3 transition-all duration-1000"
                           :style="{ width: opt.pct + '%', background: opt.color }">
                        <span class="text-white text-xs font-bold">{{ opt.pct }}%</span>
                      </div>
                    </div>
                    <span class="text-white/35 text-xs w-6 text-right">{{ opt.votes }}</span>
                  </div>
                </div>
                <!-- Response count -->
                <div class="mt-4 flex items-center gap-2 text-xs" style="color:rgba(255,255,255,.3);">
                  <i class="fa-solid fa-check-double text-green-400/60"></i>
                  <span><strong class="text-white/60">32</strong> / 40 ishtirokchi javob berdi</span>
                </div>
              </div>
            </div>

            <!-- Right: info panel -->
            <div class="w-52 flex-shrink-0 border-l p-4" style="background:white; border-color:#e5e7eb;">
              <!-- Session code card -->
              <div class="rounded-xl p-3 mb-4 text-center" style="background:#f5f3ff; border:1px solid #ede9fe;">
                <p class="text-violet-500 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <i class="fa-solid fa-circle fa-beat mr-1" style="color:#7c3aed; font-size:6px;"></i>
                  Sessiya kodi
                </p>
                <p class="font-black text-gray-900 text-xl tracking-[.15em]">ABC123</p>
              </div>
              <!-- Info rows -->
              <div class="space-y-2.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-gray-400 flex items-center gap-1.5">
                    <i class="fa-solid fa-users text-gray-300"></i>Ishtirokchilar
                  </span>
                  <span class="font-bold text-gray-700">40</span>
                </div>
                <div class="flex items-center justify-between text-xs">
                  <span class="text-gray-400 flex items-center gap-1.5">
                    <i class="fa-solid fa-reply text-gray-300"></i>Javoblar
                  </span>
                  <span class="font-bold text-gray-700">32</span>
                </div>
                <div class="flex items-center justify-between text-xs">
                  <span class="text-gray-400 flex items-center gap-1.5">
                    <i class="fa-solid fa-circle-question text-gray-300"></i>Savollar
                  </span>
                  <span class="font-bold text-gray-700">3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── FEATURES ── -->
    <section id="features" class="pb-24">
      <div class="page-container">
        <div class="text-center mb-12">
          <p class="text-xs font-semibold uppercase tracking-widest mb-3" style="color:rgba(167,139,250,.7);">
            Imkoniyatlar
          </p>
          <h2 class="text-3xl sm:text-4xl font-black text-white">
            Har bir dars uchun <span style="color:#a78bfa;">qurol</span>
          </h2>
          <p class="mt-3 text-sm max-w-xl mx-auto" style="color:rgba(255,255,255,.4);">
            6 turdagi savol va real vaqt natijalari bilan talabalaringiz diqqatini doim ushlab turing
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="feat in features" :key="feat.title"
            class="group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 cursor-default"
            style="background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.07);"
            onmouseover="this.style.borderColor='rgba(167,139,250,.25)'; this.style.background='rgba(255,255,255,.05)'"
            onmouseout="this.style.borderColor='rgba(255,255,255,.07)'; this.style.background='rgba(255,255,255,.03)'">
            <div :class="feat.iconBg" class="w-10 h-10 rounded-xl flex items-center justify-center mb-4">
              <i :class="feat.icon" class="text-base"></i>
            </div>
            <h3 class="font-bold text-white text-sm mb-1.5">{{ feat.title }}</h3>
            <p class="text-xs leading-relaxed" style="color:rgba(255,255,255,.4);">{{ feat.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── HOW IT WORKS ── -->
    <section id="how" class="pb-24">
      <div class="page-container">
        <div class="text-center mb-12">
          <p class="text-xs font-semibold uppercase tracking-widest mb-3" style="color:rgba(167,139,250,.7);">
            Qanday ishlaydi
          </p>
          <h2 class="text-3xl sm:text-4xl font-black text-white">
            3 qadamda tayyor
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <!-- Connector line -->
          <div class="hidden md:block absolute top-8 left-1/4 right-1/4 h-px"
               style="background:linear-gradient(90deg, transparent, rgba(167,139,250,.25), transparent);"></div>

          <div v-for="(step, i) in steps" :key="i" class="text-center">
            <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 relative"
                 :style="{ background: step.bg }">
              <i :class="step.icon" class="text-xl"></i>
              <div class="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                   style="background:#1a1033; border:1.5px solid rgba(167,139,250,.3); color:#a78bfa;">
                {{ i + 1 }}
              </div>
            </div>
            <h3 class="font-bold text-white text-sm mb-2">{{ step.title }}</h3>
            <p class="text-xs leading-relaxed max-w-xs mx-auto" style="color:rgba(255,255,255,.4);">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── JOIN CTA ── -->
    <section class="pb-24">
      <div class="page-container">
      <div class="max-w-xl mx-auto">
        <div class="rounded-2xl p-8 text-center relative overflow-hidden"
             style="background:rgba(109,40,217,.12); border:1px solid rgba(139,92,246,.2);">
          <!-- glow -->
          <div class="absolute inset-0 pointer-events-none"
               style="background:radial-gradient(ellipse 60% 60% at 50% 0%, rgba(139,92,246,.12), transparent);"></div>

          <div class="relative z-10">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
                 style="background:rgba(139,92,246,.2); border:1px solid rgba(139,92,246,.3);">
              <i class="fa-solid fa-keyboard text-violet-400 text-lg"></i>
            </div>
            <h2 class="text-xl font-bold text-white mb-1">Sessiya kodingiz bormi?</h2>
            <p class="text-sm mb-6" style="color:rgba(255,255,255,.4);">
              Hisob kerak emas — to'g'ridan-to'g'ri qo'shiling
            </p>
            <div class="flex gap-2">
              <input v-model="joinCode" type="text" placeholder="ABC123" maxlength="6"
                class="flex-1 px-4 py-3 rounded-xl text-center text-xl font-black tracking-[.2em] uppercase focus:outline-none transition-all"
                style="background:rgba(255,255,255,.07); border:1.5px solid rgba(255,255,255,.12);
                       color:white; caret-color:#a78bfa;"
                onfocus="this.style.borderColor='rgba(167,139,250,.5)'; this.style.background='rgba(255,255,255,.1)'"
                onblur="this.style.borderColor='rgba(255,255,255,.12)'; this.style.background='rgba(255,255,255,.07)'"
                @keyup.enter="goJoin" />
              <button @click="goJoin"
                class="px-5 py-3 rounded-xl font-bold text-white transition-all hover:-translate-y-0.5 flex items-center gap-2"
                style="background:linear-gradient(135deg,#7c3aed,#6d28d9); box-shadow:0 4px 16px rgba(124,58,237,.3);">
                <i class="fa-solid fa-arrow-right text-sm"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>

    <!-- ── FOOTER ── -->
    <footer class="pb-10 border-t" style="border-color:rgba(255,255,255,.05);">
      <div class="page-container pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-bolt text-white text-xs"></i>
          </div>
          <span class="font-bold text-sm" style="color:rgba(255,255,255,.5);">
            Sharq Mentimeter
          </span>
        </div>
        <p class="text-xs" style="color:rgba(255,255,255,.25);">
          © 2025 Sharq Universiteti. Barcha huquqlar himoyalangan.
        </p>
        <div class="flex items-center gap-4">
          <router-link to="/join" class="text-xs transition-colors"
            style="color:rgba(255,255,255,.3);"
            onmouseover="this.style.color='rgba(255,255,255,.6)'"
            onmouseout="this.style.color='rgba(255,255,255,.3)'">Qo'shilish</router-link>
          <router-link to="/login" class="text-xs transition-colors"
            style="color:rgba(255,255,255,.3);"
            onmouseover="this.style.color='rgba(255,255,255,.6)'"
            onmouseout="this.style.color='rgba(255,255,255,.3)'">Kirish</router-link>
          <router-link to="/register" class="text-xs transition-colors"
            style="color:rgba(255,255,255,.3);"
            onmouseover="this.style.color='rgba(255,255,255,.6)'"
            onmouseout="this.style.color='rgba(255,255,255,.3)'">Ro'yxatdan o'tish</router-link>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const joinCode = ref('');

const goJoin = () => {
  if (joinCode.value.trim().length >= 4)
    router.push(`/join/${joinCode.value.trim().toUpperCase()}`);
};

const stats = [
  { value: '500+', label: 'Faol foydalanuvchi' },
  { value: '10K+', label: 'Yaratilgan sessiya' },
  { value: '99%', label: 'Mamnunlik darajasi' },
];

const demoSlides = [
  { icon: 'fa-solid fa-chart-bar text-indigo-400', label: 'Qaysi texnologiya?' },
  { icon: 'fa-solid fa-cloud text-sky-400',        label: 'So\'z bulutu' },
  { icon: 'fa-solid fa-bullseye text-rose-400',    label: 'Viktorina' },
];

const demoOptions = [
  { label: 'Vue.js',   pct: 45, votes: 14, color: 'linear-gradient(90deg,#6366f1,#8b5cf6)' },
  { label: 'React',    pct: 32, votes: 10, color: 'linear-gradient(90deg,#06b6d4,#3b82f6)' },
  { label: 'Angular',  pct: 16, votes: 5,  color: 'linear-gradient(90deg,#f97316,#ef4444)' },
  { label: 'Svelte',   pct: 10, votes: 3,  color: 'linear-gradient(90deg,#10b981,#14b8a6)' },
];

const features = [
  {
    icon: 'fa-solid fa-chart-bar text-indigo-400', iconBg: 'bg-indigo-500/15',
    title: 'Ko\'p Tanlovli Savol',
    desc: 'Variantli savollar yarating, natijalar ustunli grafik ko\'rinishida real vaqtda ko\'rsatiladi.',
  },
  {
    icon: 'fa-solid fa-cloud text-sky-400', iconBg: 'bg-sky-500/15',
    title: 'So\'z Bulutu',
    desc: 'Talabalar so\'z yuboring — eng ko\'p takrorlangan so\'zlar kattaroq ko\'rsatiladi.',
  },
  {
    icon: 'fa-solid fa-bullseye text-rose-400', iconBg: 'bg-rose-500/15',
    title: 'Viktorina Rejimi',
    desc: 'To\'g\'ri va noto\'g\'ri javobli testlar orqali bilimlarni mustahkamlang.',
  },
  {
    icon: 'fa-solid fa-star text-amber-400', iconBg: 'bg-amber-500/15',
    title: 'Baholash Shkala',
    desc: 'Yulduzli baholash tizimi bilan fikr-mulohaza to\'plang va o\'rtacha bahoni ko\'ring.',
  },
  {
    icon: 'fa-solid fa-pen-nib text-emerald-400', iconBg: 'bg-emerald-500/15',
    title: 'Ochiq Matn',
    desc: 'Talabalar erkin fikr yozsin — barcha javoblar ekranda ko\'rsatiladi.',
  },
  {
    icon: 'fa-solid fa-chart-line text-violet-400', iconBg: 'bg-violet-500/15',
    title: 'Batafsil Tahlil',
    desc: 'Har bir sessiya natijasini CSV yoki PDF formatda yuklab oling va tahlil qiling.',
  },
];

const steps = [
  {
    icon: 'fa-solid fa-layer-group text-indigo-300', bg: 'rgba(99,102,241,.15)',
    title: 'Sessiya yarating',
    desc: 'Bir necha daqiqada savollar qo\'shing, vaqtni belgilang va sessiyangizni tayyorlang.',
  },
  {
    icon: 'fa-solid fa-presentation-screen text-violet-300', bg: 'rgba(139,92,246,.15)',
    title: 'Taqdimot qiling',
    desc: 'QR kod yoki 6 xonali kod orqali talabalar darhol qo\'shiladi.',
  },
  {
    icon: 'fa-solid fa-chart-pie text-pink-300', bg: 'rgba(236,72,153,.15)',
    title: 'Natijalarni ko\'ring',
    desc: 'Jonli grafik va statistikani kuzating, keyin batafsil hisobot yuklab oling.',
  },
];
</script>
