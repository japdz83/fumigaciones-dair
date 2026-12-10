<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  article: {
    type: Object,
    required: true
  }
})

function normalizeParagraph(paragraph) {
  if (typeof paragraph === 'string') {
    return { lead: '', text: paragraph }
  }
  return {
    lead: paragraph?.lead || '',
    text: paragraph?.text || ''
  }
}
</script>

<template>
	<article
		v-if="article"
		class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group"
	>
		<div
			v-if="article.image"
			class="w-full max-h-[480px] overflow-hidden bg-slate-100 flex justify-center"
		>
			<img
				:src="getAssetUrl(article.image)"
				:alt="article.imageAlt || article.title || 'Tratamiento'"
				class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
			/>
		</div>

		<div class="p-6 sm:p-10 space-y-5">
			<span
				class="inline-block w-fit text-xs font-semibold uppercase tracking-wider text-[#F53855] bg-[#FFECEC] px-3 py-1 rounded-full"
			>
				Protocolo sanitario
			</span>

			<h2
				v-if="article.title"
				class="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132A]"
			>
				{{ article.title }}
			</h2>

			<div
				class="space-y-4 text-sm sm:text-base text-[#4F5665] leading-relaxed pt-1"
			>
				<p
					v-for="(paragraph, index) in article.paragraphs"
					:key="index"
				>
					<strong
						v-if="normalizeParagraph(paragraph).lead"
						class="font-semibold text-[#0B132A]"
					>
						{{ normalizeParagraph(paragraph).lead }}
					</strong>
					{{
            normalizeParagraph(paragraph).lead
              ? ` ${normalizeParagraph(paragraph).text}`
              : normalizeParagraph(paragraph).text
					}}
				</p>
			</div>
		</div>
	</article>
</template>
