<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  clients: {
    type: Object,
    default: () => ({ title: 'Nuestros Clientes', items: [] })
  }
})
</script>

<template>
	<section
		v-if="clients?.items?.length"
		class="py-14 bg-[#F8F8F8] border-y border-slate-200/80"
	>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<h2
				class="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132A] text-center mb-10"
			>
				{{ clients.title || 'Nuestros Clientes' }}
			</h2>

			<div
				class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center"
			>
				<div
					v-for="client in clients.items"
					:key="client.id"
					class="bg-white rounded-xl border border-slate-200/80 hover:border-[#F53855]/40 p-4 h-28 flex items-center justify-center shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
				>
					<img
						:src="getAssetUrl(client.logo)"
						:alt="client.name"
						class="max-h-16 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
					/>
				</div>
			</div>
		</div>
	</section>
</template>
