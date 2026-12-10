<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  /** Retraso en milisegundos (útil para animar cards en cascada usando index * 100) */
  delay: {
    type: Number,
    default: 0
  },
  /** Duración de la animación en milisegundos */
  duration: {
    type: Number,
    default: 700
  },
  /** Distancia inicial hacia abajo en píxeles antes de entrar */
  distance: {
    type: Number,
    default: 60
  },
  /** Porcentaje visible del elemento para disparar la animación (0 a 1) */
  threshold: {
    type: Number,
    default: 0.15
  },
  /** Ejecutar solo la primera vez que entra en pantalla */
  once: {
    type: Boolean,
    default: true
  },
  /** Etiqueta HTML a renderizar (div, section, article, etc.) */
  tag: {
    type: String,
    default: 'div'
  }
})

const elementRef = ref(null)
const isVisible = ref(false)
let observer = null

onMounted(() => {
  if (!elementRef.value || typeof IntersectionObserver === 'undefined') {
    isVisible.value = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          if (props.once && observer) {
            observer.unobserve(entry.target)
          }
        } else if (!props.once) {
          isVisible.value = false
        }
      })
    },
    {
      threshold: props.threshold,
      rootMargin: '0px 0px -40px 0px'
    }
  )

  observer.observe(elementRef.value)
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
	<component
		:is="tag"
		ref="elementRef"
		class="scroll-reveal"
		:class="{ 'is-visible': isVisible }"
		:style="{
      '--reveal-delay': `${delay}ms`,
      '--reveal-duration': `${duration}ms`,
      '--reveal-distance': `${distance}px`
    }"
	>
		<slot />
	</component>
</template>

<style scoped>
.scroll-reveal {
  opacity: 0;
  transform: translate3d(0, var(--reveal-distance, 60px), 0);
  transition:
    opacity var(--reveal-duration, 700ms) cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms),
    transform var(--reveal-duration, 700ms) cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms);
  will-change: opacity, transform;
}

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
