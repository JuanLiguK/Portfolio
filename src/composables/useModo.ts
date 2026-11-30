import { ref } from 'vue'
import type { Modo } from '@/components/ui/ModeSelector.vue'

// Estado compartido del selector Laboral / Personal.
const modo = ref<Modo>('laboral')

export function useModo() {
  return { modo }
}
