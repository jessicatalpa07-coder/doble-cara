<script setup>
import { ref, onMounted } from 'vue'
import { treureFonsBlanc } from '../utils/treureFons'
import { ruta } from '../connexions/polaroids'

const persona = ruta('img/persona.png')
const personaSrc = ref('')
const alternativa = ref(false)
const menuObert = ref(false)

// Treiem el fons blanc de la foto perquè l'home quedi DAVANT dels colors.
onMounted(async () => {
  try {
    personaSrc.value = await treureFonsBlanc(persona)
  } catch {
    personaSrc.value = persona
    alternativa.value = true
  }
})
</script>

<template>
  <main class="pagina">
    <header class="barra d-flex align-items-center">
      <button
        type="button"
        class="menu-btn"
        aria-label="Obrir o tancar el menú"
        aria-controls="menu-principal"
        :aria-expanded="menuObert"
        @click="menuObert = !menuObert"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <nav
        v-if="menuObert"
        id="menu-principal"
        class="menu d-flex flex-column shadow"
        aria-label="Menú principal"
        @click="menuObert = false"
      >
        <RouterLink to="/">Inici</RouterLink>
        <RouterLink to="/blava">Món blau</RouterLink>
        <RouterLink to="/vermella">Món vermell</RouterLink>
      </nav>
    </header>

    <section class="escena">
      <div class="costats d-flex">
        <RouterLink
          to="/blava"
          class="costat costat--blau d-flex align-items-center justify-content-center"
          aria-label="Triar la pastilla blava"
        >
          <span class="clica">CLICA AQUÍ</span>
        </RouterLink>

        <RouterLink
          to="/vermella"
          class="costat costat--vermell d-flex align-items-center justify-content-center"
          aria-label="Triar la pastilla vermella"
        >
          <span class="clica">CLICA AQUÍ</span>
        </RouterLink>
      </div>

      <img
        v-if="personaSrc"
        class="persona"
        :class="{ 'persona--multiply': alternativa }"
        :src="personaSrc"
        alt="Home amb una pastilla blava i una de vermella a les mans"
      />

      <span class="vs" aria-hidden="true">VS</span>

      <h1 class="titol d-flex align-items-center justify-content-center">ESCULL UNA PASTILLA</h1>
    </section>
  </main>
</template>

<style scoped>
.pagina {
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #000;
  color: #fff;
  overflow: hidden;
}

.barra {
  position: relative;
  z-index: 10;
  flex: none;
  height: 56px;
  padding: 0 1rem;
  background: #000;
}

.menu-btn {
  background: none;
  border: 0;
  color: #fff;
  cursor: pointer;
  padding: 0.4rem;
}

.menu-btn:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

.menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 210px;
  padding: 0.4rem 0;
  background: #000;
  border-top: 1px solid #333;
}

.menu a {
  padding: 0.75rem 1.3rem;
  color: #fff;
  text-decoration: none;
  font-family: 'Anton', Impact, sans-serif;
  letter-spacing: 0.05em;
}

.menu a:hover,
.menu a:focus-visible {
  background: #222;
}

.escena {
  position: relative;
  flex: 1;
  min-height: 0;
}

/* Franja de color a dalt; sota queda la franja negra amb el títol */
.costats {
  position: absolute;
  inset: 0 0 28% 0;
  overflow: hidden;
  z-index: 1;
}

.costat {
  flex: 1;
  color: #fff;
  text-decoration: none;
  transition: filter 0.4s ease, transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.costat--blau {
  background: #1636c9;
  padding-right: 20%;
}

.costat--vermell {
  background: #c4231c;
  padding-left: 20%;
}

.clica {
  font-family: 'Anton', Impact, sans-serif;
  font-size: clamp(1.3rem, 3.4vw, 2.6rem);
  letter-spacing: 0.04em;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.costat:hover,
.costat:focus-visible {
  filter: brightness(1.18);
  transform: scale(1.04);
}

.costat:hover .clica,
.costat:focus-visible .clica {
  transform: scale(1.3);
}

.persona {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: 2%;
  height: 86%;
  max-width: 90%;
  transform: translateX(-50%);
  object-fit: contain;
  pointer-events: none;
}

.persona--multiply {
  mix-blend-mode: multiply;
}

.vs {
  position: absolute;
  left: 50%;
  top: 57%;
  transform: translateX(-50%);
  z-index: 4;
  font-family: 'Anton', Impact, sans-serif;
  font-size: clamp(1.4rem, 3vw, 2.4rem);
  pointer-events: none;
}

.titol {
  position: absolute;
  inset: auto 0 0 0;
  height: 28%;
  margin: 0;
  z-index: 5;
  text-align: center;
  font-family: 'Anton', Impact, sans-serif;
  font-weight: 400;
  font-size: clamp(1.5rem, 4vw, 3.2rem);
  letter-spacing: 0.12em;
  pointer-events: none;
}

@media (max-width: 640px) {
  .pagina {
    min-height: 100dvh;
  }

  .costats {
    bottom: 25%;
  }

  /* La persona s'ancora a la vora inferior de la zona de colors.
     Així el tall pla de la jaqueta es fon amb la franja negra de baix */
  .persona {
    top: auto;
    bottom: 25%;
    height: 72%;
    max-width: 95%;
    object-position: center bottom;
  }

  .clica {
    font-size: clamp(0.9rem, 4vw, 1.3rem);
    text-align: center;
  }

  .titol {
    height: 25%;
    padding: 0 1rem;
    font-size: clamp(1.3rem, 6vw, 2rem);
    letter-spacing: 0.06em;
  }

  .vs {
    top: auto;
    bottom: 27%;
    font-size: 1.3rem;
  }
}
</style>