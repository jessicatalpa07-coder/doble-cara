<script setup>
import BotoPausa from './components/BotoPausa.vue'
</script>

<template>
  <BotoPausa />

  <RouterView v-slot="{ Component, route }">
    <Transition name="fade" mode="out-in">
      <component :is="Component" :key="route.path" />
    </Transition>
  </RouterView>
</template>

<style>
/* Tipografies (els fitxers han d'estar a public/fonts/) */
@font-face {
  font-family: 'Elegant';
  src: url('/fonts/elegant.ttf') format('truetype');
  font-display: swap;
}
@font-face {
  font-family: 'ElegantText';
  src: url('/fonts/elegant-text.ttf') format('truetype');
  font-display: swap;
}
@font-face {
  font-family: 'Graffiti';
  src: url('/fonts/graffiti.otf') format('opentype');
  font-display: swap;
}
@font-face {
  font-family: 'GraffitiText';
  src: url('/fonts/graffiti-text.ttf') format('truetype');
  font-display: swap;
}

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #000; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.35s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* Si l'usuari té activat "menys moviment" al sistema */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}

/* Si l'usuari prem el botó "Pausar animacions" */
.sense-moviment *,
.sense-moviment *::before,
.sense-moviment *::after {
  transition: none !important;
  animation: none !important;
  scroll-behavior: auto !important;
}
</style>