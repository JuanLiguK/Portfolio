<script setup lang="ts">
import { ref } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import RichText from '@/components/ui/RichText.vue'
import { juegosFavoritos, perfil } from '@/data/perfil'
import imgCounterStrike from '@/assets/img/juego-counter-strike.png'

// Íconos de los juegos. Los que están en null se muestran como el
// recuadro celeste del diseño hasta que agregues la imagen.
const iconos: Record<string, string | null> = {
  Minecraft: null,
  'Albion Online': null,
  'Counter-Strike': imgCounterStrike,
}

// Si el MP4 todavía no está en public/video/, el fondo queda liso.
const hayVideo = ref(true)
</script>

<template>
  <section id="gamer" class="seccion gamer">
    <video
      v-if="hayVideo"
      class="video-fondo"
      :src="perfil.videoGameplay"
      autoplay
      muted
      loop
      playsinline
      aria-hidden="true"
      @error="hayVideo = false"
    />
    <div v-if="hayVideo" class="velo" aria-hidden="true" />

    <div class="contenedor contenido">
      <SectionHeader
        titulo="Jugador **semi profesional** de videojuegos"
        bajada="Desde hace **3 años**"
      />

      <h3 class="favoritos">Juegos favoritos:</h3>

      <ul class="juegos">
        <li v-for="juego in juegosFavoritos" :key="juego" class="juego">
          <img v-if="iconos[juego]" :src="iconos[juego]!" :alt="`Logo de ${juego}`" class="icono" />
          <span v-else class="icono icono-vacio" aria-hidden="true" />
          <span class="nombre">{{ juego }}</span>
        </li>
      </ul>

      <div class="logros">
        <RichText as="p" class="logro" text="**Top 20** de Argentina" />
        <span class="icono icono-vacio" aria-hidden="true" />
        <p class="logro">Ve cómo <a href="#gamer" class="acento subrayado">juego</a></p>
        <p class="logro"><a href="#gamer" class="acento subrayado">Stats</a> en tiempo real</p>
      </div>
    </div>
    <BackToTop />
  </section>
</template>

<style scoped>
.gamer {
  overflow: hidden;
}

.video-fondo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.velo {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(41, 52, 107, 0.75), rgba(41, 52, 107, 0.55));
}

.contenido {
  position: relative;
}

.favoritos {
  margin-top: 72px;
  font-size: clamp(32px, 3.5vw, 48px);
  font-weight: 400;
  line-height: 1.5;
}

.juegos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: end;
  gap: 32px;
  margin-top: 96px;
  padding: 0;
  list-style: none;
}

.juego {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.nombre {
  font-size: clamp(28px, 3.3vw, 48px);
  line-height: 1.5;
}

.icono {
  width: 167px;
  height: 167px;
  border-radius: 18px;
  object-fit: cover;
}

.icono-vacio {
  display: block;
  width: 162px;
  height: 152px;
  border-radius: 26px;
  background: var(--color-acento);
}

.logros {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 40px;
  text-align: center;
}

.logro {
  font-size: clamp(24px, 2.5vw, 36px);
  line-height: 1.5;
}

.subrayado {
  text-decoration: underline;
  text-underline-position: from-font;
}

@media (max-width: 720px) {
  .juegos {
    grid-template-columns: 1fr;
    margin-top: 40px;
  }
}
</style>
