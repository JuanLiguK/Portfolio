<script setup lang="ts">
import { computed } from 'vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import RichText from '@/components/ui/RichText.vue'
import { buscarProyecto } from '@/data/proyectos'

const props = defineProps<{ slug: string }>()
const proyecto = computed(() => buscarProyecto(props.slug))
</script>

<template>
  <section v-if="proyecto" class="seccion detalle">
    <div class="contenedor">
      <SectionHeader
        nivel="h1"
        :eyebrow="proyecto.orden"
        :titulo="proyecto.titulo"
        :bajada="proyecto.categoria"
      />

      <article class="tarjeta">
        <img class="imagen" :src="proyecto.imagen" :alt="`Captura de ${proyecto.titulo}`" />
        <div class="cuerpo">
          <RichText as="p" :text="`Integrantes: ${proyecto.integrantes}`" />
          <RichText v-for="(parrafo, i) in proyecto.historia" :key="i" as="p" :text="parrafo" />
        </div>
      </article>
    </div>

    <p class="pie">
      Proyecto hecho en {{ proyecto.anio }}, como actividad escolar en la <span class="acento">ORT</span>
    </p>
    <BackToTop :to="'/#proyectos'" />
  </section>

  <section v-else class="seccion contenedor">
    <SectionHeader nivel="h1" titulo="Proyecto no encontrado" />
    <BackToTop to="/#proyectos" />
  </section>
</template>

<style scoped>
.detalle {
  padding-top: 25px;
}

.detalle :deep(.titulo-seccion) {
  margin-top: 0;
}

.tarjeta {
  width: min(747px, 100%);
  margin: 24px auto 0;
  padding: 24px;
  border-radius: 32px;
  background: var(--color-tarjeta);
}

.imagen {
  width: 100%;
  aspect-ratio: 700 / 384;
  border-radius: 30px;
  object-fit: cover;
}

.cuerpo {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 48px 12px 40px;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.1px;
}

.pie {
  position: absolute;
  left: 18px;
  bottom: 32px;
  max-width: 340px;
  font-size: 20px;
  line-height: 1.5;
}

@media (max-width: 960px) {
  .pie {
    position: static;
    margin: 32px var(--margen-lateral) 64px;
  }

  .cuerpo {
    font-size: 17px;
  }
}
</style>
