<script setup>
import { RouterLink } from 'vue-router'
import { getAssetUrl } from '@/utils/asset'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'

defineProps({
  services: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
	<section v-if="services.length" class="py-14 bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div
				class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
			>
				<article
					v-for="service in services"
					:key="service.id"
					class="bg-white rounded-xl border border-slate-200/90 border-t-4 border-t-[#F53855] hover:border-[#F53855]/50 hover:border-t-[#F53855] p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
				>
					<div>
						<div
							class="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#F53855] p-2.5 transition-transform duration-300 group-hover:scale-105"
						>
							<img
								:src="getAssetUrl(service.icon)"
								:alt="service.title"
								class="w-full h-full object-contain"
							/>
						</div>

						<h3
							class="text-lg font-bold text-[#0B132A] group-hover:text-[#F53855] text-center mb-2 transition-colors"
						>
							{{ service.title }}
						</h3>

						<p
							class="text-sm text-[#4F5665] text-center leading-relaxed"
						>
							{{ service.description }}
						</p>
					</div>

					<div class="mt-6 text-center">
						<ButtonPrimary
							:to="service.to || '/servicios-residenciales'"
							add-class="text-xs px-5 py-2.5 rounded-full"
						>
							{{ service.ctaText || 'Saber más' }}
						</ButtonPrimary>
					</div>
				</article>
			</div>
		</div>
	</section>
</template>
