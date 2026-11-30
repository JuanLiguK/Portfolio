<script setup lang="ts">
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import RichText from '@/components/ui/RichText.vue'
import { experienciaDestacada, perfil } from '@/data/perfil'
import imgMvp from '@/assets/img/mvp-experience.png'
</script>

<template>
  <section id="experiencia" class="seccion">
    <div class="contenedor">
      <SectionHeader
        eyebrow="Sobre mí"
        titulo="Experiencia destacada"
        bajada="La mejor experiencia escolar que tuve."
      />

      <article class="tarjeta">
        <img class="imagen" :src="imgMvp" alt="Afiche de MVP Experience 26" />

        <div class="info">
          <p class="categoria">{{ experienciaDestacada.categoria }}</p>
          <h3 class="titulo">{{ experienciaDestacada.titulo }}</h3>
          <div class="descripcion">
            <p class="etiqueta">Descripción</p>
            <RichText as="p" class="texto" :text="experienciaDestacada.descripcion" />
          </div>
        </div>

        <a
          v-if="perfil.linkMvp"
          :href="perfil.linkMvp"
          target="_blank"
          rel="noopener"
          class="saber-mas"
        >
          Saber más sobre MVP
        </a>
      </article>
    </div>
    <BackToTop />
  </section>
</template>

<style scoped>
.tarjeta {
  position: relative;
  display: flex;
  align-items: center;
  gap: 48px;
  margin-top: 64px;
  padding: 40px;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-tarjeta);
  background: var(--color-tarjeta);
}

.imagen {
  flex-shrink: 0;
  width: 320px;
  height: 403px;
  border-radius: 12px;
  object-fit: cover;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  min-width: 0;
}

.categoria,
.etiqueta {
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-acento);
}

.categoria {
  font-size: 13px;
  line-height: 20px;
  letter-spacing: 1.56px;
}

.titulo {
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
  letter-spacing: -0.48px;
}

.descripcion {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.etiqueta {
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 1.44px;
}

.texto {
  font-size: 18px;
  line-height: 28px;
  color: var(--color-texto-descripcion);
}

.saber-mas {
  position: absolute;
  top: 23px;
  right: 40px;
  font-size: 18px;
  line-height: 28px;
}

.saber-mas:hover {
  color: var(--color-acento);
}

@media (max-width: 860px) {
  .tarjeta {
    flex-direction: column;
    align-items: stretch;
    padding: 24px;
    padding-top: 64px;
  }

  .imagen {
    width: 100%;
    height: auto;
    aspect-ratio: 320 / 403;
    max-width: 320px;
    align-self: center;
  }
}
</style>
