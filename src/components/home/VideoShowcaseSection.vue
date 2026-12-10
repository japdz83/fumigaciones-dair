<script setup>
defineProps({
  videoSection: {
    type: Object,
    default: () => null
  }
})
</script>

<template>
	<section
		v-if="videoSection?.src"
		class="py-14 bg-slate-50 border-t border-slate-200"
	>
		<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
			<div
				class="aspect-video w-full rounded-xl overflow-hidden shadow-md bg-slate-900"
			>
				<video
					class="w-full h-full object-cover"
					controls
					preload="metadata"
				>
					<source
						:src="videoSection.src"
						:type="videoSection.type || 'video/mp4'"
					/>
					Tu navegador no soporta la reproducción de video.
				</video>
			</div>
		</div>
	</section>
</template>
