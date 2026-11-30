<script setup lang="ts">
import { ref } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import RichText from '@/components/ui/RichText.vue'
import { juegosFavoritos, perfil } from '@/data/perfil'
import imgCounterStrike from '@/assets/img/juego-counter-strike.png'
import imgAlbion from '@/assets/img/juego-albion.png'
import imgMinecraft from '@/assets/img/juego-minecraft.png'

// Íconos de los juegos, como en el diseño:
//  - 'caja'  → imagen sobre el recuadro celeste
//  - 'libre' → imagen sola
type Icono = { src: string; estilo: 'caja' | 'libre'; ancho: number; alto: number }

const iconos: Record<string, Icono> = {
  Minecraft: { src: imgMinecraft, estilo: 'caja', ancho: 123, alto: 135 },
  'Albion Online': { src: imgAlbion, estilo: 'libre', ancho: 294, alto: 165 },
  'Counter-Strike': { src: imgCounterStrike, estilo: 'libre', ancho: 167, alto: 167 },
}

// Si el MP4 no está en public/video/, el fondo queda liso.
const hayVideo = ref(true)

// "Ve cómo juego" abre el mismo clip con sonido y controles.
const dialogo = ref<HTMLDialogElement>()
const reproductor = ref<HTMLVideoElement>()

function abrirVideo() {
  dialogo.value?.showModal()
  reproductor.value?.play()
}

function alCerrar() {
  reproductor.value?.pause()
}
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
          <span v-if="iconos[juego]?.estilo === 'caja'" class="caja">
            <img :src="iconos[juego]!.src" :alt="`Logo de ${juego}`" :width="iconos[juego]!.ancho" :height="iconos[juego]!.alto" />
          </span>
          <img
            v-else-if="iconos[juego]"
            :src="iconos[juego]!.src"
            :alt="`Logo de ${juego}`"
            :width="iconos[juego]!.ancho"
            :height="iconos[juego]!.alto"
            class="icono"
          />
          <span class="nombre">{{ juego }}</span>
        </li>
      </ul>

      <div class="logros">
        <RichText as="p" class="logro" text="**Top 20** de Argentina" />
        <span class="caja">
          <img :src="imgMinecraft" alt="Bloque de Minecraft" width="123" height="135" />
        </span>
        <p class="logro">
          Ve cómo
          <button v-if="hayVideo" type="button" class="enlace acento subrayado" @click="abrirVideo">
            juego
          </button>
          <span v-else>juego</span>
        </p>
        <p class="logro"><a :href="perfil.linkStats" target="_blank" rel="noopener" class="acento subrayado">Stats</a> en tiempo real</p>
      </div>
    </div>
    <BackToTop />

    <dialog ref="dialogo" class="dialogo" aria-label="Video de gameplay (sin sonido)" @close="alCerrar" @click.self="dialogo?.close()">
      <form method="dialog">
        <button class="cerrar" aria-label="Cerrar video">✕</button>
      </form>
      <video ref="reproductor" :src="perfil.videoGameplay" controls playsinline preload="none" />
    </dialog>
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
  background: linear-gradient(rgba(41, 52, 107, 0.75), rgba(41, 52, 107, 0.55) 50%, rgba(41, 52, 107, 0.85));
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
  max-width: 100%;
  height: auto;
  border-radius: 18px;
}

/* Recuadro celeste con la imagen encima, como en Figma */
.caja {
  display: grid;
  place-items: center;
  width: 162px;
  height: 152px;
  border-radius: 26px;
  background: var(--color-acento);
}

.caja img {
  width: 123px;
  height: 135px;
  object-fit: contain;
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

.enlace {
  padding: 0;
  border: 0;
  background: none;
  font-size: inherit;
  line-height: inherit;
}

.enlace:hover {
  filter: brightness(1.15);
}

.dialogo {
  width: min(1100px, 92vw);
  padding: 0;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-tarjeta);
  background: #000;
  overflow: hidden;
}

.dialogo::backdrop {
  background: rgba(14, 22, 36, 0.8);
}

.dialogo video {
  width: 100%;
}

.cerrar {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 1;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.6);
  color: var(--color-texto);
  font-size: 16px;
}

@media (max-width: 720px) {
  .juegos {
    grid-template-columns: 1fr;
    margin-top: 40px;
  }
}
</style>
