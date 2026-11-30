<script setup lang="ts">
import SectionHeader from '@/components/ui/SectionHeader.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
import { pasiones } from '@/data/perfil'
import imgOratoria from '@/assets/img/pasion-oratoria.png'
import imgVideojuegos from '@/assets/img/pasion-videojuegos.png'
import imgMvp from '@/assets/img/mvp-experience.png'
import imgYoutube from '@/assets/img/logo-youtube.png'
import etiquetaPandemia from '@/assets/img/etiqueta-pandemia.svg'
</script>

<template>
  <section id="pasiones" class="seccion">
    <div class="contenedor">
      <SectionHeader titulo="Mis **pasiones**" bajada="Más sobre **mí**." />

      <div class="tarjetas">
        <article class="tarjeta">
          <img class="imagen oratoria" :src="imgOratoria" alt="Ilustración de oratoria" />
          <h3 class="titulo">{{ pasiones.oratoria.titulo }}</h3>
          <p class="texto">{{ pasiones.oratoria.texto }}</p>
          <div class="influencia">
            <p class="texto">{{ pasiones.oratoria.influencia }}</p>
            <img class="mvp" :src="imgMvp" alt="Afiche de MVP Experience 26" />
          </div>
        </article>

        <article class="tarjeta">
          <img class="imagen videojuegos" :src="imgVideojuegos" alt="Cartel de neón de videojuegos" />
          <h3 class="titulo">{{ pasiones.videojuegos.titulo }}</h3>
          <p class="texto">{{ pasiones.videojuegos.texto }}</p>
          <p class="muy-influenciado">Muy <span class="acento">influenciado</span> por:</p>
          <div class="influencia">
            <p class="texto">{{ pasiones.videojuegos.influencia }}</p>
            <figure class="youtube">
              <img :src="imgYoutube" alt="Logo de YouTube" />
              <figcaption :style="{ backgroundImage: `url(${etiquetaPandemia})` }">Pandemia</figcaption>
            </figure>
          </div>
        </article>
      </div>
    </div>
    <BackToTop />
  </section>
</template>

<style scoped>
.tarjetas {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 32px 160px;
  margin-top: 56px;
}

.tarjeta {
  display: flex;
  flex-direction: column;
  width: 373px;
  max-width: 100%;
  min-height: 662px;
  padding: 10px 18px 24px;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio-tarjeta);
  background: var(--color-tarjeta);
}

.imagen {
  align-self: center;
  border-radius: 25px;
  object-fit: cover;
}

.imagen.oratoria {
  width: 100%;
  height: 254px;
}

.imagen.videojuegos {
  width: 255px;
  height: 272px;
}

.titulo {
  margin-top: 32px;
  padding-inline: 6px;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.12px;
}

.texto {
  margin-top: 8px;
  padding-inline: 6px;
  font-size: 15px;
  line-height: 1.5;
}

.muy-influenciado {
  margin-top: 32px;
  text-align: center;
  font-size: 24px;
  line-height: 1.5;
}

.influencia {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: auto;
  padding-top: 32px;
}

.influencia .texto {
  max-width: 171px;
  margin-top: 0;
}

.mvp {
  width: 156px;
  height: 197px;
  border-radius: 12px;
  object-fit: cover;
}

.youtube {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  margin: 0;
}

.youtube img {
  width: 107px;
  height: 75px;
  object-fit: cover;
}

.youtube figcaption {
  width: 125px;
  height: 46px;
  background-size: 100% 100%;
  color: var(--color-acento);
  font-size: 24px;
  line-height: 46px;
  text-align: center;
}
</style>
