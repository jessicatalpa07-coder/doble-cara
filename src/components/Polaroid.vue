
<script setup>
import { ref } from 'vue'

// Aquest component rep les fotos i els textos des de les props.
const props = defineProps({
  imagen: { type: String, required: true },
  frase: { type: String, required: true },
  fecha: { type: String, default: '' },
  titulo: { type: String, default: '' },
  variant: { type: String, default: 'blanca' },
  alt: { type: String, default: '' },

  // Desordre del món vermell
  inclinacion: { type: Number, default: 0 },
  dx: { type: Number, default: 0 },
  dy: { type: Number, default: 0 },
  escala: { type: Number, default: 1 },
})

// Controla si la fotografia està girada.
const girada = ref(false)

const alternar = () => {
  girada.value = !girada.value
}
</script>

<template>
  <article
    class="polaroid"
    role="button"
    :aria-pressed="girada"
    :aria-label="girada ? 'Tancar fotografia' : 'Obrir fotografia'"
    :class="[`polaroid--${variant}`, { 'is-flipped': girada }]"
    :style="{
      '--tilt': `${inclinacion}deg`,
      '--dx': `${dx}%`,
      '--dy': `${dy}%`,
      '--escala': escala,
    }"
    tabindex="0"
    @click="alternar"
    @keydown.enter.prevent="alternar"
    @keydown.space.prevent="alternar"
  >
    <div class="polaroid__inner">
      <figure class="cara cara--frente">
        <img :src="imagen" :alt="alt" loading="lazy" />
        <figcaption v-if="titulo" class="peu">
          {{ titulo }}
        </figcaption>
      </figure>

      <div class="cara cara--dorso">
        <p class="frase">{{ frase }}</p>
        <span v-if="fecha" class="fecha">{{ fecha }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.polaroid {
  --paper: #fff;
  --ink: #14233a;
  --edge: rgba(0, 0, 0, 0.18);
  --font-text: 'ElegantText', Georgia, serif;

  position: relative;
  aspect-ratio: 5 / 6;
  perspective: 1000px;
 transform: translate(calc(var(--dx) * var(--k, 1)), calc(var(--dy) * var(--k, 1))) rotate(var(--tilt)) scale(var(--escala));
  cursor: pointer;
  outline: none;
}

.polaroid--negra {
  --paper: #0c0c0c;
  --ink: #f2ece4;
  --edge: rgba(255, 255, 255, 0.12);
  --font-text: 'GraffitiText', 'Marker Felt', cursive;
}

/* La fotografia seleccionada passa per davant */
.polaroid:hover,
.polaroid:focus-visible {
  z-index: 5;
}

.polaroid.is-flipped {
  z-index: 6;
}

.polaroid__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.polaroid.is-flipped .polaroid__inner {
  transform: rotateY(180deg);
}

.polaroid:focus-visible {
  box-shadow: 0 0 0 3px #f5b83d;
}

.cara {
  position: absolute;
  inset: 0;
  margin: 0;
  background: var(--paper);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

/* Part frontal */
.cara--frente {
  padding: 7% 7% 22%;
}

.cara--frente img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  box-shadow: inset 0 0 0 1px var(--edge);
}

.peu {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 22%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 7%;
  color: var(--ink);
  font-family: var(--font-text);
  font-size: 1.05rem;
  text-align: center;
}

/* Part del darrere */
.cara--dorso {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 10%;
  text-align: center;
  color: var(--ink);
}

.frase {
  margin: 0;
  font-family: var(--font-text);
  font-weight: 400;
   font-size: clamp(0.8rem, 2vw, 1.55rem);
  line-height: 1.3;
}

.fecha {
  font-family: var(--font-text);
  font-size: 1rem;
  opacity: 0.7;
}

/* Respectem la preferencia de reduccio de moviment */
@media (prefers-reduced-motion: reduce) {
  .polaroid__inner {
    transition: none;
  }
}
</style>
