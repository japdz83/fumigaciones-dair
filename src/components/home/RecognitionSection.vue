<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  recognition: {
    type: Object,
    default: () => null
  }
})
</script>

<template>
	<section v-if="recognition?.image" class="py-12 bg-white">
		<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
			<div class="relative z-10 flex justify-center">
				<img
					:src="getAssetUrl(recognition.image)"
					:alt="recognition.alt || 'Reconocimiento'"
					class="max-h-56 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
				/>
			</div>

			<div
				aria-hidden="true"
				class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-10/12 rounded-xl h-32 top-6 inset-x-0 mx-auto pointer-events-none"
				style="filter: blur(114px)"
			/>
		</div>
	</section>
</template>
