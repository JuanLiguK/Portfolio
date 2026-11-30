<script setup lang="ts">
import { useRoute } from 'vue-router'
import HeroSection from '@/components/HeroSection.vue'
import ModeSelector from '@/components/ui/ModeSelector.vue'
import ProjectsSection from '@/components/laboral/ProjectsSection.vue'
import TeamworkSection from '@/components/laboral/TeamworkSection.vue'
import FeaturedExperience from '@/components/laboral/FeaturedExperience.vue'
import GamerSection from '@/components/personal/GamerSection.vue'
import PassionsSection from '@/components/personal/PassionsSection.vue'
import { useModo } from '@/composables/useModo'
import { heroLaboral, heroPersonal } from '@/data/perfil'

const { modo } = useModo()

// Permite compartir un link directo: /?modo=personal
const route = useRoute()
if (route.query.modo === 'personal' || route.query.modo === 'laboral') modo.value = route.query.modo
</script>

<template>
  <div class="selector-fila">
    <ModeSelector v-model="modo" />
  </div>

  <Transition name="fundido" mode="out-in">
    <div v-if="modo === 'laboral'" key="laboral">
      <HeroSection v-bind="heroLaboral" />
      <ProjectsSection />
      <TeamworkSection />
      <FeaturedExperience />
    </div>

    <div v-else key="personal">
      <HeroSection v-bind="heroPersonal" />
      <GamerSection />
      <PassionsSection />
    </div>
  </Transition>
</template>

<style scoped>
.selector-fila {
  display: flex;
  justify-content: center;
  padding-top: 60px;
}

.fundido-enter-active,
.fundido-leave-active {
  transition: opacity 0.2s ease;
}

.fundido-enter-from,
.fundido-leave-to {
  opacity: 0;
}
</style>
