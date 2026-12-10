<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  service: {
    type: Object,
    required: true
  }
})
</script>

<template>
	<article
		class="h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#F53855]/30 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
	>
		<div class="h-60 sm:h-64 w-full overflow-hidden bg-slate-100">
			<img
				:src="getAssetUrl(service.image)"
				:alt="service.title"
				class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
			/>
		</div>

		<div class="p-6 flex-1 flex flex-col">
			<span
				class="inline-block w-fit text-[11px] font-semibold uppercase tracking-wider text-[#F53855] bg-[#FFECEC] px-2.5 py-0.5 rounded-full mb-2.5"
			>
				Servicio garantizado
			</span>

			<h3
				class="text-base sm:text-lg font-bold tracking-tight text-[#0B132A] mb-2.5 group-hover:text-[#F53855] transition-colors"
			>
				{{ service.title }}
			</h3>

			<p class="text-sm text-[#4F5665] leading-relaxed">
				{{ service.description }}
			</p>
		</div>
	</article>
</template>
