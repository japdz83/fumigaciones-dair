<script setup>
import { getAssetUrl } from '@/utils/asset'
import ButtonOutline from '@/components/common/ButtonOutline.vue'

defineProps({
  clientsSection: {
    type: Object,
    default: () => ({ title: 'Nuestros Clientes', items: [] })
  }
})
</script>

<template>
	<section
		v-if="clientsSection?.items?.length"
		class="py-14 bg-[#F8F8F8] border-y border-slate-200/80"
	>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<h2
				class="text-2xl sm:text-3xl font-bold text-[#0B132A] text-center mb-10"
			>
				{{ clientsSection.title || 'Nuestros Clientes' }}
			</h2>

			<div
				class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center"
			>
				<div
					v-for="client in clientsSection.items"
					:key="client.id"
					class="bg-white rounded-xl border border-slate-200/80 hover:border-[#F53855]/40 p-4 h-28 flex items-center justify-center shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
				>
					<img
						:src="getAssetUrl(client.logo)"
						:alt="client.name || 'Cliente'"
						class="max-h-16 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
					/>
				</div>
			</div>

			<div v-if="clientsSection.ctaText" class="mt-10 text-center">
				<ButtonOutline
					:to="clientsSection.to || '/quienes-somos'"
					add-class="text-sm px-6 py-2.5"
				>
					{{ clientsSection.ctaText }}
				</ButtonOutline>
			</div>
		</div>
	</section>
</template>
