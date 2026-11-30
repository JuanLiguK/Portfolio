<script setup lang="ts">
import RichText from './RichText.vue'

/** Encabezado de sección: eyebrow + título + bajada (admiten **resaltado**). */
defineProps<{ eyebrow?: string; titulo: string; bajada?: string; nivel?: 'h1' | 'h2' }>()
</script>

<template>
  <header class="encabezado">
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <RichText :as="nivel ?? 'h2'" class="titulo-seccion" :text="titulo" />
    <RichText v-if="bajada" as="p" class="bajada" :text="bajada" />
  </header>
</template>

<style scoped>
.encabezado {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
