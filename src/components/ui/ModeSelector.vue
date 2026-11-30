<script setup lang="ts">
export type Modo = 'laboral' | 'personal'

const modo = defineModel<Modo>({ required: true })

const opciones: { valor: Modo; etiqueta: string }[] = [
  { valor: 'laboral', etiqueta: 'Laboral' },
  { valor: 'personal', etiqueta: 'Personal' },
]
</script>

<template>
  <div class="selector" role="radiogroup" aria-label="Tipo de información">
    <button
      v-for="op in opciones"
      :key="op.valor"
      type="button"
      role="radio"
      class="opcion"
      :class="{ activa: modo === op.valor }"
      :aria-checked="modo === op.valor"
      @click="modo = op.valor"
    >
      {{ op.etiqueta }}
    </button>
  </div>
</template>

<style scoped>
.selector {
  display: inline-flex;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--color-borde);
  border-radius: 999px;
  background: #1a1a1c;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5);
}

.opcion {
  height: 36px;
  padding-inline: 18px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: #8a8a90;
  font-family: var(--fuente-selector);
  font-size: 14px;
  font-weight: 500;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.opcion:hover:not(.activa) {
  color: var(--color-texto-claro);
}

.opcion.activa {
  background: var(--color-primario);
  border-color: rgba(255, 255, 255, 0.1);
  color: var(--color-texto);
}

.opcion:focus-visible {
  outline: 2px solid var(--color-acento);
  outline-offset: 2px;
}
</style>
