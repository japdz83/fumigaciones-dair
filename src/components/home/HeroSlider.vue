<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { getAssetUrl } from '@/utils/asset'

const props = defineProps({
  slides: {
    type: Array,
    default: () => []
  },
  autoplay: {
    type: Boolean,
    default: true
  },
  intervalMs: {
    type: Number,
    default: 5000
  }
})

const currentIndex = ref(0)
let timerId = null

function nextSlide() {
  if (!props.slides.length) return
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

function prevSlide() {
  if (!props.slides.length) return
  currentIndex.value =
    (currentIndex.value - 1 + props.slides.length) % props.slides.length
}

function goToSlide(index) {
  currentIndex.value = index
}

function startTimer() {
  stopTimer()
  if (props.autoplay && props.slides.length > 1) {
    timerId = setInterval(nextSlide, props.intervalMs)
  }
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
}

watch(() => props.slides, startTimer, { immediate: true })

onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<template>
	<section
		v-if="slides.length"
		class="relative w-full h-[320px] sm:h-[440px] lg:h-[560px] overflow-hidden bg-slate-900"
		@mouseenter="stopTimer"
		@mouseleave="startTimer"
	>
		<div
			class="flex h-full transition-transform duration-700 ease-out"
			:style="{ transform: `translateX(-${currentIndex * 100}%)` }"
		>
			<div
				v-for="slide in slides"
				:key="slide.id"
				class="w-full h-full shrink-0 relative"
			>
				<img
					:src="getAssetUrl(slide.image)"
					:alt="slide.title || 'Banner Dair Fumigaciones'"
					class="w-full h-full object-cover"
				/>
				<div
					v-if="slide.title"
					class="absolute inset-0 bg-slate-950/40 flex items-center justify-center px-4 text-center"
				>
					<h2
						class="text-white text-2xl sm:text-4xl lg:text-5xl font-bold max-w-3xl"
					>
						{{ slide.title }}
					</h2>
				</div>
			</div>
		</div>

		<!-- Controles anterior / siguiente -->
		<button
			v-if="slides.length > 1"
			type="button"
			aria-label="Slide anterior"
			class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900/85 text-white flex items-center justify-center transition"
			@click="prevSlide"
		>
			‹
		</button>

		<button
			v-if="slides.length > 1"
			type="button"
			aria-label="Siguiente slide"
			class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900/85 text-white flex items-center justify-center transition"
			@click="nextSlide"
		>
			›
		</button>

		<!-- Indicadores -->
		<div
			v-if="slides.length > 1"
			class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2"
		>
			<button
				v-for="(slide, idx) in slides"
				:key="slide.id"
				type="button"
				:aria-label="`Ir al slide ${idx + 1}`"
				class="h-2.5 rounded-full transition-all"
				:class="idx === currentIndex ? 'w-7 bg-emerald-400' : 'w-2.5 bg-white/60 hover:bg-white'"
				@click="goToSlide(idx)"
			/>
		</div>
	</section>
</template>
