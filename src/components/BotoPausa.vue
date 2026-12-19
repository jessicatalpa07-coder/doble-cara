<script setup>
import { gsap } from 'gsap'
import { pausat } from '../estat'

function alternar() {
  pausat.value = !pausat.value

  // Afegeix o treu la classe que desactiva transicions i animacions CSS
  document.documentElement.classList.toggle('sense-moviment', pausat.value)

  // Acaba a l'instant les animacions GSAP que estiguin en marxa
  if (pausat.value) {
    gsap.globalTimeline.getChildren(true, true, false).forEach((t) => t.progress(1))
  }
}
</script>

<template>
  <button
    type="button"
    class="btn btn-light btn-sm boto-pausa"
    :aria-pressed="pausat"
    @click="alternar"
  >
    {{ pausat ? '▶ Activar animacions' : '⏸ Pausar animacions' }}
  </button>
</template>

<style scoped>
.boto-pausa {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 200;
  font-weight: 600;
}
</style>