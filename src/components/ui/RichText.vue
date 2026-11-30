<script setup lang="ts">
import { computed } from 'vue'

/**
 * Renderiza texto con resaltados del diseño:
 *   **texto**  → celeste
 *   __texto__  → celeste y subrayado
 */
const props = withDefaults(defineProps<{ text: string; as?: string }>(), { as: 'span' })

type Parte = { texto: string; tipo: 'normal' | 'acento' | 'subrayado' }

const partes = computed<Parte[]>(() =>
  props.text
    .split(/(\*\*[^*]+\*\*|__[^_]+__)/g)
    .filter(Boolean)
    .map((p) => {
      if (p.startsWith('**')) return { texto: p.slice(2, -2), tipo: 'acento' }
      if (p.startsWith('__')) return { texto: p.slice(2, -2), tipo: 'subrayado' }
      return { texto: p, tipo: 'normal' }
    }),
)
</script>

<template>
  <component :is="as">
    <template v-for="(p, i) in partes" :key="i">
      <span v-if="p.tipo === 'acento'" class="acento">{{ p.texto }}</span>
      <span v-else-if="p.tipo === 'subrayado'" class="acento subrayado">{{ p.texto }}</span>
      <template v-else>{{ p.texto }}</template>
    </template>
  </component>
</template>

<style scoped>
.subrayado {
  text-decoration: underline;
  text-underline-position: from-font;
}
</style>
