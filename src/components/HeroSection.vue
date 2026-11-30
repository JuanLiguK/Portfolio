<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import RichText from '@/components/ui/RichText.vue'
import { datosHero, perfil } from '@/data/perfil'
import imgCodigo from '@/assets/img/hero-codigo.png'
import imgGamedev from '@/assets/img/hero-gamedev.png'

defineProps<{ titulo: string; subtitulo?: string; texto: string }>()
</script>

<template>
  <section id="inicio" class="hero">
    <div class="contenedor hero-interior">
      <div class="texto">
        <div class="titulos">
          <h1 class="titulo">{{ titulo }}</h1>
          <RichText v-if="subtitulo" as="p" class="subtitulo" :text="subtitulo" />
        </div>

        <p class="presentacion">{{ texto }}</p>

        <div class="ctas">
          <BaseButton variant="secundario" :href="perfil.cv" download>Descargar CV</BaseButton>
        </div>

        <dl id="habilidades" class="datos">
          <div v-for="dato in datosHero" :key="dato.etiqueta" class="dato">
            <dt>{{ dato.etiqueta }}</dt>
            <dd>{{ dato.valor }}</dd>
          </div>
        </dl>
      </div>

      <div class="visual" aria-hidden="true">
        <img class="codigo" :src="imgCodigo" alt="" />
        <img class="gamedev" :src="imgGamedev" alt="" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  min-height: min(calc(100vh - var(--alto-nav) - 107px), 853px);
  padding-block: 64px 96px;
}

.hero-interior {
  display: grid;
  grid-template-columns: minmax(0, 656px) minmax(0, 560px);
  justify-content: space-between;
  align-items: center;
  gap: 64px;
}

.titulos {
  min-height: 180px;
}

.titulo {
  font-size: clamp(40px, 4.5vw, 56px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -1.4px;
}

.subtitulo {
  margin-top: 4px;
  padding-left: 6px;
  font-size: 18px;
  line-height: 1.55;
}

.presentacion {
  max-width: 560px;
  margin-top: 28px;
  font-size: 20px;
  line-height: 1.5;
  color: var(--color-texto-suave);
}

.ctas {
  margin-top: 28px;
  padding-left: 6px;
}

.datos {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  margin-top: 52px;
}

.dato {
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
}

.dato dd {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.28px;
}

.dato dt {
  font-size: 14px;
  color: var(--color-texto-suave);
}

/* Composición de dos imágenes superpuestas */
.visual {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
}

.visual img {
  position: absolute;
  border-radius: 24px;
  object-fit: cover;
}

.codigo {
  top: 0;
  right: 0;
  width: 75%;
  height: 53.57%;
}

.gamedev {
  left: 0;
  top: 35.71%;
  width: 71.43%;
  height: 62.5%;
  border: 8px solid var(--color-texto-oscuro);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
}

@media (max-width: 960px) {
  .hero-interior {
    grid-template-columns: 1fr;
  }

  .titulos {
    min-height: 0;
  }

  .visual {
    max-width: 480px;
  }
}
</style>
