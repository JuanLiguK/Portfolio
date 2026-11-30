<script setup lang="ts">
/**
 * Botones del diseño:
 *  - primario  → "Contactame" (texto oscuro, 39px de alto)
 *  - secundario → "Descargar CV" (texto blanco, borde sutil, 49px de alto)
 */
withDefaults(
  defineProps<{
    variant?: 'primario' | 'secundario'
    href?: string
    download?: boolean
  }>(),
  { variant: 'primario' },
)
</script>

<template>
  <a v-if="href" :href="href" :download="download || undefined" class="boton" :class="variant">
    <slot />
  </a>
  <button v-else type="button" class="boton" :class="variant">
    <slot />
  </button>
</template>

<style scoped>
.boton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: var(--radio-boton);
  background: var(--color-primario);
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  transition:
    filter 0.15s ease,
    transform 0.15s ease;
}

.boton:hover {
  filter: brightness(1.1);
}

.boton:active {
  transform: translateY(1px);
}

.boton:focus-visible {
  outline: 2px solid var(--color-acento);
  outline-offset: 3px;
}

.primario {
  height: 39px;
  padding-inline: 18px;
  color: var(--color-texto-oscuro);
}

.secundario {
  height: 49px;
  padding-inline: 24px;
  color: var(--color-texto);
  border-color: rgba(223, 227, 230, 0.3);
}
</style>
