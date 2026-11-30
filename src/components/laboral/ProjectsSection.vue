<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import { proyectos } from '@/data/proyectos'
</script>

<template>
  <section id="proyectos" class="seccion">
    <div class="contenedor">
      <SectionHeader
        eyebrow="Trabajo seleccionado"
        titulo="Proyectos"
        bajada="Videojuegos y aplicaciones web donde combino lógica de juego, back-end y bases de datos."
      />

      <div class="grilla">
        <ProjectCard v-for="p in proyectos" :key="p.slug" :proyecto="p" />
      </div>
    </div>
    <BackToTop />
  </section>
</template>

<style scoped>
.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-top: 172px;
}

@media (max-width: 960px) {
  .grilla {
    margin-top: 64px;
  }
}
</style>
