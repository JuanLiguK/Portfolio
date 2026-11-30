<script setup lang="ts">
import flecha from '@/assets/img/flecha-arriba.svg'

/** Flecha "Volver" que aparece al pie de cada pantalla del diseño. */
const props = withDefaults(defineProps<{ to?: string; label?: string }>(), {
  to: '#inicio',
  label: 'Volver',
})
</script>

<template>
  <RouterLink v-if="props.to.startsWith('/')" :to="props.to" class="volver">
    <img :src="flecha" alt="" width="26" height="14" />
    <span>{{ props.label }}</span>
  </RouterLink>
  <a v-else :href="props.to" class="volver">
    <img :src="flecha" alt="" width="26" height="14" />
    <span>{{ props.label }}</span>
  </a>
</template>

<style scoped>
.volver {
  position: absolute;
  left: 50%;
  bottom: 44px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  font-size: 12px;
  color: var(--color-texto);
  opacity: 0.85;
  transition: opacity 0.15s ease;
}

.volver img {
  width: 24px;
  height: 12px;
}

.volver:hover {
  opacity: 1;
}
</style>
