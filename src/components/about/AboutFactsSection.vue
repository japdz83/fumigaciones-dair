<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  facts: {
    type: Array,
    default: () => []
  },
  durationMs: {
    type: Number,
    default: 1200
  }
})

const displayValues = ref([])
let rafId = null

function animateCounters() {
  if (!props.facts.length) return
  displayValues.value = props.facts.map(() => 0)
  const startTime = performance.now()

  function step(now) {
    const progress = Math.min((now - startTime) / props.durationMs, 1)
    displayValues.value = props.facts.map((fact) =>
      Math.round(fact.value * progress)
    )
    if (progress < 1) {
      rafId = requestAnimationFrame(step)
    }
  }

  rafId = requestAnimationFrame(step)
}

onMounted(animateCounters)
onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
	<section
		v-if="facts.length"
		class="py-14 bg-white border-b border-slate-200/80"
	>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
			<div
				class="relative z-10 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
			>
				<div
					v-for="(fact, idx) in facts"
					:key="fact.id"
					class="space-y-1.5"
				>
					<div class="text-3xl sm:text-4xl font-bold text-[#F53855]">
						<span>{{ fact.prefix }}</span
						><span>{{ displayValues[idx] ?? fact.value }}</span
						><span>{{ fact.suffix }}</span>
					</div>
					<p class="text-sm sm:text-base font-medium text-[#4F5665]">
						{{ fact.label }}
					</p>
				</div>
			</div>

			<div
				aria-hidden="true"
				class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-11/12 rounded-xl h-32 top-6 inset-x-0 mx-auto pointer-events-none"
				style="filter: blur(114px)"
			/>
		</div>
	</section>
</template>
