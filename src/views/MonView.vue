<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { gsap } from 'gsap'
import PolaroidGrid from '../components/PolaroidGrid.vue'
import { mons } from '../data/mons'
import { carregarPolaroids, ruta } from '../connexions/polaroids'
import { pausat } from '../estat'

const props = defineProps({
  variant: { type: String, default: 'blanca' },
})

const mon = computed(() => mons[props.variant])

// ---------- DADES (fetch) ----------
const polaroids = ref([])
const carregant = ref(true)
const error = ref('')
const font = ref('')

onMounted(async () => {
  try {
    const resultat = await carregarPolaroids()
    polaroids.value = resultat.polaroids
    font.value = resultat.font
  } catch (e) {
    error.value = "No s'han pogut carregar les fotografies."
  } finally {
    carregant.value = false
  }

  await nextTick()

  const fotos = document.querySelectorAll('.polaroid')
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (pausat.value || reduit) {
    gsap.set(fotos, { opacity: 1, y: 0 })
  } else {
    gsap.from(fotos, {
      opacity: 0,
      y: 45,
      duration: 0.8,
      stagger: { each: 0.2, from: 'start' },
      ease: 'power2.out',
    })
  }
})

// ---------- PEGATINES ----------
const pegatines = computed(() => {
  const color = props.variant === 'blanca' ? 'blau' : 'vermell'

  return [1, 2, 3, 4, 5].map(numero => ({
    id: `${color}${numero}`,
    numero,
    src: ruta(`img/${color}${numero}.png`),
  }))
})

const escales = {
  vermell1: 1.45,
  vermell4: 1.45,
}

function escalaPer(src) {
  const nom = src.split('/').pop().replace('.png', '')
  return escales[nom] ?? 1
}

const zona = ref(null)
const colocades = ref([])
let seguentId = 0
const arrossegament = ref(null)

// Treu totes les pegatines de la paret (control de l'usuari)
function netejar() {
  colocades.value = []
}

// Alternativa de teclat. Enter/Espai col·loca la pegatina en una posició aleatòria
function colocarAleatoria(src) {
  const ample = zona.value.clientWidth
  colocades.value.push({
    id: ++seguentId,
    src,
    x: 100 + Math.random() * Math.max(ample - 200, 50),
    y: 150 + Math.random() * 400,
  })
}

function iniciarArrossegament(event, src, id = null) {
  event.preventDefault()
  event.stopPropagation()

  const rect = zona.value.getBoundingClientRect()

  arrossegament.value = {
    src,
    id,
    nova: !id,
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
    iniciX: event.clientX,
    iniciY: event.clientY,
    mogut: false,
  }

  window.addEventListener('pointermove', mourePegatina)
  window.addEventListener('pointerup', acabarArrossegament)
}

function mourePegatina(event) {
  if (!arrossegament.value) return

  const rect = zona.value.getBoundingClientRect()
  const mida = 45

  let x = event.clientX - rect.left
  let y = event.clientY - rect.top

  x = Math.max(mida, Math.min(x, rect.width - mida))
  y = Math.max(mida, Math.min(y, rect.height - mida))

  const drag = arrossegament.value

  if (
    Math.abs(event.clientX - drag.iniciX) > 5 ||
    Math.abs(event.clientY - drag.iniciY) > 5
  ) {
    drag.mogut = true
  }

  drag.x = x
  drag.y = y

  if (!drag.nova) {
    const pegatina = colocades.value.find(p => p.id === drag.id)

    if (pegatina) {
      pegatina.x = x
      pegatina.y = y
    }
  }
}

function acabarArrossegament() {
  const drag = arrossegament.value

  if (drag && drag.nova && drag.mogut) {
    colocades.value.push({
      id: ++seguentId,
      src: drag.src,
      x: drag.x,
      y: drag.y,
    })
  }

  arrossegament.value = null

  window.removeEventListener('pointermove', mourePegatina)
  window.removeEventListener('pointerup', acabarArrossegament)
}

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', mourePegatina)
  window.removeEventListener('pointerup', acabarArrossegament)
})
</script>

<template>
  <main ref="zona" class="mon" :class="`mon--${variant}`">
    <!-- Fons de la paret: element fix propi (funciona a GitHub Pages, Firebase i iOS) -->
    <div
      class="fons"
      aria-hidden="true"
      :style="{ backgroundImage: `url(${mon.fons})` }"
    ></div>

    <RouterLink to="/" class="inici" aria-label="Tornar a l'inici">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3L12 3Z" />
      </svg>
    </RouterLink>

    <h1 class="titol">{{ mon.titol }}</h1>

    <!-- Instrucció inicial (comprensió de la interfície) -->
    <p class="instruccio">
      Gira les fotos amb clic o Enter. Arrossega les pegatines de la cistella cap a la paret
      (amb teclat: Tab fins a una pegatina i Enter).
    </p>

    <!-- Botó per netejar (control de l'experiència) -->
    <button
      v-if="colocades.length"
      type="button"
      class="btn btn-dark btn-sm d-block mx-auto mb-3 boto-netejar"
      @click="netejar"
    >
      Netejar pegatines ({{ colocades.length }})
    </button>

    <!-- Estat de càrrega (Bootstrap spinner) -->
    <div v-if="carregant" class="text-center text-white my-4" role="status">
      <div class="spinner-border" aria-hidden="true"></div>
      <p class="mt-2">Carregant fotografies…</p>
    </div>

    <!-- Missatge d'error (Bootstrap alert) -->
    <div v-if="error" class="alert alert-warning w-75 mx-auto" role="alert">
      {{ error }}
    </div>

    <PolaroidGrid :polaroids="polaroids" :variant="variant" />

    <img
      v-for="pegatina in colocades"
      :key="pegatina.id"
      :src="pegatina.src"
      class="pegatina-colocada"
      :style="{
        left: `${pegatina.x}px`,
        top: `${pegatina.y}px`,
        '--escala': escalaPer(pegatina.src)
      }"
      alt=""
      draggable="false"
      @pointerdown="iniciarArrossegament($event, pegatina.src, pegatina.id)"
    />

    <img
      v-if="arrossegament && arrossegament.nova"
      :src="arrossegament.src"
      class="pegatina-preview"
      :style="{
        left: `${arrossegament.x}px`,
        top: `${arrossegament.y}px`,
        '--escala': escalaPer(arrossegament.src)
      }"
      alt=""
      draggable="false"
    />

    <div class="zona-cistella">
      <img class="cistella" :src="mon.cistella" alt="Cistella de pegatines" />

      <div class="pegatines-disponibles">
        <!-- tabindex, role i aria-label perquè es puguin usar amb teclat -->
        <img
          v-for="pegatina in pegatines"
          :key="pegatina.id"
          :src="pegatina.src"
          class="pegatina-miniatura"
          alt=""
          tabindex="0"
          role="button"
          :aria-label="`Afegir pegatina ${pegatina.numero} a la paret`"
          :style="{ '--escala': escalaPer(pegatina.src) }"
          draggable="false"
          @pointerdown="iniciarArrossegament($event, pegatina.src)"
          @keydown.enter.prevent="colocarAleatoria(pegatina.src)"
          @keydown.space.prevent="colocarAleatoria(pegatina.src)"
        />
      </div>
    </div>

    <!-- Indica d'on vénen les dades (Firebase o JSON) amb una badge de Bootstrap -->
    <span v-if="font" class="badge text-bg-dark position-fixed bottom-0 start-0 m-2 font-dades">
      Dades: {{ font }}
    </span>
  </main>
</template>

<style scoped>
.mon {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  padding-top: 4.5rem;
  overflow-x: clip;
  background-color: #222;
}

/* Fons fix: funciona també a iOS, on background-attachment: fixed falla */
.fons {
  position: fixed;
  inset: 0;
  z-index: -1;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.mon--blanca {
  --font-titol: 'Elegant', Georgia, serif;
  --font-instruccio: 'ElegantText', Georgia, serif;
}

.mon--negra {
  --font-titol: 'Graffiti', Impact, sans-serif;
  --font-instruccio: 'GraffitiText', 'Marker Felt', cursive;
}

.inici {
  position: absolute;
  top: 1rem;
  left: 1.2rem;
  z-index: 60;
  transition: transform 0.25s ease;
}

.inici:hover {
  transform: scale(1.15);
}

.mon--blanca .inici {
  color: #0e1b33;
}

.mon--negra .inici {
  color: #fff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
}

/* El títol, el text i el botó queden SEMPRE per sobre de les polaroids */
.titol {
  position: relative;
  z-index: 20;
  margin: 0;
  text-align: center;
  font-family: var(--font-titol);
  font-weight: 400;
  font-size: clamp(2rem, 5vw, 3.8rem);
}

.mon--blanca .titol {
  color: #12264d;
  text-shadow: 3px 1px 0 rgba(255, 255, 255, 0.55);
}

.mon--negra .titol {
  color: #B6363F;
  letter-spacing: 0.03em;
  text-shadow: 3px 3px 0 #340000;
  -webkit-text-stroke: 1.5px #340000;
}

/* Text d'instruccions: píndola de color segons el món */
.instruccio {
  position: relative;
  z-index: 20;
  width: fit-content;
  max-width: 85%;
  margin: 0.8rem auto 1.2rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-family: var(--font-instruccio);
  font-size: clamp(0.75rem, 1.4vw, 0.9rem);
  line-height: 1.35;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.mon--blanca .instruccio {
  background: #14307a;
  color: #fff;
  border: 2px solid #8fb0ff;
}

.mon--negra .instruccio {
  background: #120000;
  color: #f2ece4;
  border: 2px solid #B6363F;
  letter-spacing: 0.02em;
}

.boto-netejar {
  position: relative;
  z-index: 20;
}

.font-dades {
  z-index: 70;
}

.zona-cistella {
  position: fixed;
  right: 1.5rem;
  bottom: -4rem;
  z-index: 55;
  width: clamp(180px, 25vw, 360px);
}

.cistella {
  display: block;
  width: 100%;
  pointer-events: none;
}

.pegatines-disponibles {
  position: absolute;
  top: 24%;
  left: 20%;
  width: 60%;
  height: 56%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-content: center;
  gap: 4% 5%;
}

.pegatina-miniatura {
  width: 28%;
  aspect-ratio: 1;
  object-fit: contain;
  cursor: grab;
  touch-action: none;
  user-select: none;
  transform: scale(var(--escala, 1));
  transition: transform 0.2s ease;
}

.pegatina-miniatura:nth-child(1) {
  translate: 18% 0;
}

.pegatina-miniatura:nth-child(3) {
  translate: -18% 0;
}

.pegatina-miniatura:nth-child(n + 4) {
  translate: 0 -14%;
}

.pegatina-miniatura:hover {
  transform: scale(calc(var(--escala, 1) * 1.2));
}

.pegatina-miniatura:active {
  cursor: grabbing;
}

/* Es veu quin element té el focus quan navegues amb Tab */
.pegatina-miniatura:focus-visible {
  outline: 3px solid #f5b83d;
  outline-offset: 3px;
  border-radius: 8px;
}

.pegatina-colocada,
.pegatina-preview {
  position: absolute;
  width: clamp(58px, 8vw, 102px);
  height: auto;
  object-fit: contain;
  transform: translate(-50%, -50%) scale(var(--escala, 1));
  z-index: 50;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
}

.pegatina-colocada:active {
  cursor: grabbing;
}

.pegatina-preview {
  pointer-events: none;
  opacity: 0.85;
}

@media (max-width: 640px) {
  .zona-cistella {
    right: 0.3rem;
    bottom: -1.8rem;
    width: 140px;
  }

  .instruccio {
    max-width: 92%;
    border-radius: 1rem;
    font-size: 0.75rem;
  }
}
</style>