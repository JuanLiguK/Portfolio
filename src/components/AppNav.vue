<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import { useModo } from '@/composables/useModo'
import { perfil } from '@/data/perfil'

const { modo } = useModo()

const links = [
  { etiqueta: 'Proyectos', hash: '#proyectos' },
  { etiqueta: 'Sobre mí', hash: '#sobre-mi' },
  { etiqueta: 'Habilidades', hash: '#habilidades' },
]

const contacto = perfil.email ? `mailto:${perfil.email}` : undefined
</script>

<template>
  <nav class="nav" aria-label="Principal">
    <div class="contenedor nav-interior">
      <RouterLink :to="{ path: '/', hash: '#inicio' }" class="logo">{{ perfil.nombre }}</RouterLink>

      <ul class="links">
        <li v-for="link in links" :key="link.hash">
          <RouterLink :to="{ path: '/', hash: link.hash }" @click="modo = 'laboral'">
            {{ link.etiqueta }}
          </RouterLink>
        </li>
      </ul>

      <BaseButton variant="primario" :href="contacto">Contactame</BaseButton>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  background: var(--color-nav);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.nav-interior {
  display: flex;
  align-items: center;
  min-height: var(--alto-nav);
  gap: 36px;
}

.logo {
  font-size: 16px;
  font-weight: 600;
  margin-right: auto;
}

.links {
  display: flex;
  gap: 36px;
  padding: 0;
  list-style: none;
}

.links a {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-texto-claro);
  transition: color 0.15s ease;
}

.links a:hover {
  color: var(--color-acento);
}

@media (max-width: 720px) {
  .nav-interior {
    min-height: 72px;
    gap: 16px;
  }

  .links {
    display: none;
  }
}
</style>
