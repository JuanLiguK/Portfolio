<script setup lang="ts">
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import RichText from '@/components/ui/RichText.vue'
import { equipos } from '@/data/perfil'
import silueta from '@/assets/img/equipo-silueta.png'

const [mediapp, trucatro, cavedepths] = equipos
</script>

<template>
  <section id="sobre-mi" class="seccion">
    <div class="contenedor">
      <SectionHeader
        eyebrow="Sobre mí"
        titulo="Amplia experiencia en trabajos grupales."
        bajada="Experiencia **liderando** equipos"
      />

      <!-- Composición: tres equipos alrededor de una silueta central -->
      <div class="equipos">
        <RichText as="p" class="equipo izquierda" :text="`**${mediapp!.proyecto}**: ${mediapp!.texto}`" />
        <div class="centro">
          <RichText as="p" class="equipo" :text="`**${trucatro!.proyecto}**: ${trucatro!.texto}`" />
          <img :src="silueta" alt="" width="269" height="269" />
        </div>
        <RichText as="p" class="equipo derecha" :text="`**${cavedepths!.proyecto}**: ${cavedepths!.texto}`" />
      </div>

      <!-- Espacios para fotos de los equipos (por ahora siluetas, como en el diseño) -->
      <ul class="fotos" aria-label="Fotos de los equipos">
        <li v-for="n in 4" :key="n"><img :src="silueta" alt="" width="269" height="269" /></li>
      </ul>
    </div>
    <BackToTop />
  </section>
</template>

<style scoped>
.equipos {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  gap: 24px;
  margin-top: 64px;
}

.equipo {
  font-size: 18px;
  line-height: 1.55;
}

.izquierda {
  padding-bottom: 107px;
}

.derecha {
  padding-bottom: 139px;
}

.centro {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  text-align: center;
}

.centro img {
  width: 269px;
  height: 269px;
  object-fit: cover;
}

.fotos {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  margin-top: 48px;
  padding: 0;
  list-style: none;
}

.fotos li:nth-child(2) {
  margin-right: auto;
}

.fotos img {
  width: 269px;
  height: 269px;
  object-fit: cover;
}

@media (max-width: 960px) {
  .equipos {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }

  .izquierda,
  .derecha {
    padding-bottom: 0;
  }

  .fotos {
    flex-wrap: wrap;
    justify-content: center;
  }

  .fotos li:nth-child(2) {
    margin-right: 0;
  }

  .fotos img {
    width: 140px;
    height: 140px;
  }
}
</style>
