<script setup>
import { getAssetUrl } from '@/utils/asset'
import ScrollReveal from '@/components/common/ScrollReveal.vue'

defineProps({
  intro: {
    type: Object,
    default: () => ({})
  }
})
</script>

<template>
	<section v-if="intro" class="py-12 sm:py-16 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
			<ScrollReveal>
				<div
					class="relative z-10 bg-white rounded-2xl border border-slate-200/80 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
				>
					<div
						v-if="intro.image"
						class="lg:col-span-6 h-full min-h-[260px] bg-slate-100 overflow-hidden"
					>
						<img
							:src="getAssetUrl(intro.image)"
							:alt="intro.imageAlt || intro.title || 'Servicio'"
							class="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
						/>
					</div>

					<div class="lg:col-span-6 p-6 sm:p-10 space-y-4">
						<div
							class="w-12 h-12 rounded-2xl bg-[#FFECEC] text-[#F53855] flex items-center justify-center shadow-xs"
						>
							<svg
								v-if="intro.icon === 'buildings'"
								class="w-6 h-6"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01"
								/>
							</svg>

							<svg
								v-else
								class="w-6 h-6"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"
								/>
							</svg>
						</div>

						<h2
							v-if="intro.title"
							class="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132A]"
						>
							{{ intro.title }}
						</h2>

						<p
							v-if="intro.description"
							class="text-sm sm:text-base text-[#4F5665] leading-relaxed"
						>
							{{ intro.description }}
						</p>
					</div>
				</div>
			</ScrollReveal>

			<!-- Sombra difuminada ambiental de la plantilla -->
			<div
				aria-hidden="true"
				class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-11/12 rounded-xl h-44 top-8 inset-x-0 mx-auto pointer-events-none"
				style="filter: blur(114px)"
			/>
		</div>
	</section>
</template>
