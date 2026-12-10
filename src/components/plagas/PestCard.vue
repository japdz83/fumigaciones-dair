<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  pest: {
    type: Object,
    required: true
  }
})

defineEmits(['select'])
</script>

<template>
	<article
		class="h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#F53855]/30 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
	>
		<div
			class="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100 flex items-center justify-center border-b border-slate-100"
		>
			<img
				:src="getAssetUrl(pest.image)"
				alt=""
				aria-hidden="true"
				class="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-30 pointer-events-none select-none"
			/>

			<img
				:src="getAssetUrl(pest.image)"
				:alt="pest.title"
				class="relative z-10 max-h-full max-w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]"
			/>
		</div>

		<div class="p-6 flex-1 flex flex-col justify-between gap-5">
			<div>
				<span
					class="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F53855] bg-[#FFECEC] px-2.5 py-0.5 rounded-full mb-2.5"
				>
					Ficha técnica
				</span>

				<h2
					class="text-lg sm:text-xl font-bold tracking-tight text-[#0B132A] mb-2.5 line-clamp-2 group-hover:text-[#F53855] transition-colors"
				>
					{{ pest.title }}
				</h2>

				<p class="text-sm text-[#4F5665] leading-relaxed line-clamp-3">
					{{ pest.summary }}
				</p>
			</div>

			<div
				class="pt-4 border-t border-slate-100 flex items-center justify-between"
			>
				<button
					type="button"
					class="inline-flex items-center gap-2 text-sm font-semibold text-[#F53855] hover:text-[#E02442] transition-colors cursor-pointer"
					@click="$emit('select', pest)"
				>
					<span>{{ pest.readMoreLabel || 'Leer más' }}</span>
					<span
						class="transition-transform duration-200 group-hover:translate-x-1"
						aria-hidden="true"
						>→</span
					>
				</button>
			</div>
		</div>
	</article>
</template>
