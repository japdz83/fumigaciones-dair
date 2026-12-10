<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  about: {
    type: Object,
    default: () => ({})
  }
})
</script>

<template>
	<section v-if="about" class="py-12 sm:py-16 bg-white">
		<div
			class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative"
		>
			<div class="lg:col-span-6 relative z-10">
				<div
					v-if="about.image"
					class="rounded-2xl overflow-hidden border border-slate-200/80 shadow-md bg-slate-100"
				>
					<img
						:src="getAssetUrl(about.image)"
						:alt="about.title || 'Dair Fumigaciones'"
						class="w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-[1.03]"
					/>
				</div>
			</div>

			<div class="lg:col-span-6 space-y-4 relative z-10">
				<span
					class="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F53855] bg-[#FFECEC] px-3 py-0.5 rounded-full"
				>
					Quiénes somos
				</span>

				<h2
					v-if="about.title"
					class="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132A]"
				>
					{{ about.title }}
				</h2>

				<p
					v-for="(paragraph, idx) in about.paragraphs"
					:key="idx"
					class="text-[#4F5665] leading-relaxed text-sm sm:text-base"
				>
					{{ paragraph }}
				</p>
			</div>

			<div
				aria-hidden="true"
				class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-11/12 rounded-xl h-44 top-8 inset-x-0 mx-auto pointer-events-none"
				style="filter: blur(114px)"
			/>
		</div>
	</section>
</template>
