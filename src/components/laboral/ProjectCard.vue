<script setup lang="ts">
import type { Proyecto } from '@/data/proyectos'

/** "Proyecto destacado" de Figma: imagen, categoría, título, descripción y stack. */
defineProps<{ proyecto: Proyecto }>()
</script>

<template>
  <article class="tarjeta">
    <img class="imagen" :src="proyecto.imagen" :alt="`Captura de ${proyecto.titulo}`" />
    <div class="info">
      <span class="tag">{{ proyecto.categoria }}</span>
      <h3 class="titulo">{{ proyecto.titulo }}</h3>
      <p class="descripcion">{{ proyecto.resumen }}</p>
      <p class="stack">{{ proyecto.stack }}</p>
      <RouterLink :to="`/proyectos/${proyecto.slug}`" class="ver">
        Ver proyecto →
        <span class="sr-only">{{ proyecto.titulo }}</span>
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.tarjeta {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-tarjeta);
  background: var(--color-tarjeta);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.tarjeta:hover {
  transform: translateY(-4px);
  border-color: rgba(75, 192, 242, 0.35);
}

.imagen {
  width: 100%;
  height: 240px;
  object-fit: cover;
}

.info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px;
}

.tag {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--color-tag-fondo);
  color: var(--color-acento);
  font-size: 12px;
  font-weight: 600;
}

.titulo {
  margin-top: 12px;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.12px;
}

.descripcion {
  margin-top: 12px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--color-texto-suave);
}

.stack {
  margin-top: 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-texto-claro);
}

.ver {
  margin-top: 12px;
  font-size: 14px;
  font-weight: 600;
}

/* Toda la tarjeta es clickeable */
.ver::after {
  content: '';
  position: absolute;
  inset: 0;
}

.ver:focus-visible {
  outline: none;
}

.tarjeta:has(.ver:focus-visible) {
  outline: 2px solid var(--color-acento);
  outline-offset: 3px;
}
</style>
