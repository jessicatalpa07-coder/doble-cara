<script setup>
import { computed } from 'vue'
import Polaroid from './Polaroid.vue'

const props = defineProps({
  polaroids: { type: Array, required: true },
  variant: { type: String, default: 'blanca' },
})

// Món vermell: cada polaroid té la seva rotació (graus), desplaçament (%) i escala.
const DESORDRE = [
  { inclinacion: -9, dx: -50, dy: -15, escala: 1.05 },
  { inclinacion: 7, dx: 0, dy: -4, escala: 0.95 },
  { inclinacion: -4, dx: 60, dy: -25, escala: 1.05 },
  { inclinacion: 12, dx: -25, dy: 10, escala: 0.95 },
  { inclinacion: -13, dx: 15, dy: 10, escala: 1.05 },
  { inclinacion: 5, dx: 50, dy: -5, escala: 0.95 },
  { inclinacion: -7, dx: -55, dy: 30, escala: 1.05 },
  { inclinacion: 10, dx: -20, dy: 30, escala: 1.0 },
  { inclinacion: -11, dx: 10, dy: 15, escala: 1.10 },
]

const caos = computed(() => props.variant === 'negra')

const items = computed(() =>
  [...props.polaroids]
    .sort((a, b) => a.orden - b.orden)
    .map((p, i) => ({
      id: p.id,
      titulo: p.titulo,
      ...p[props.variant],
      ...(caos.value ? DESORDRE[i % DESORDRE.length] : {}),
    }))
)
</script>

<template>
  <!-- Graella de Bootstrap: container > row > col (2 per fila a mòbil, 3 a pantalla gran) -->
  <div class="container contenidor" :class="{ 'contenidor--caos': caos }">
    <div class="row justify-content-center" :class="caos ? 'g-1' : 'g-3 g-md-4'">
      <div
        v-for="item in items"
        :key="item.id"
        class="col-6 col-md-4"
      >
        <Polaroid
          :imagen="item.imagen"
          :frase="item.frase"
          :fecha="item.fecha"
          :titulo="item.titulo"
          :alt="item.descripcion"
          :variant="variant"
          :inclinacion="item.inclinacion"
          :dx="item.dx"
          :dy="item.dy"
          :escala="item.escala"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.contenidor {
  --k: 1; /* intensitat del desordre */
  max-width: 900px;
  padding-top: 3rem;
  padding-bottom: 9rem;
}

.contenidor--caos {
  max-width: 960px;
  padding-top: 7rem;
}

/* A mòbil: menys marge i desordre més suau perquè les fotos no surtin de la pantalla */
@media (max-width: 640px) {
  .contenidor {
    --k: 0.3;
    padding-top: 2rem;
    padding-bottom: 7rem;
  }

  .contenidor--caos {
    padding-top: 3.5rem;
  }
}
</style>