<script setup>
import BaseModal from '@/components/common/BaseModal.vue'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'
import ButtonOutline from '@/components/common/ButtonOutline.vue'
import { getAssetUrl } from '@/utils/asset'

defineProps({
  pest: {
    type: Object,
    default: null
  }
})

defineEmits(['close'])

const whatsappUrl = 'https://api.whatsapp.com/send?phone=584127081929'
</script>

<template>
	<BaseModal
		:visible="Boolean(pest)"
		:header="pest?.title || ''"
		width="820px"
		@close="$emit('close')"
	>
		<div
			v-if="pest"
			:key="pest.id"
			class="space-y-5 text-sm sm:text-base text-[#4F5665] leading-relaxed pest-modal-content"
		>
			<div
				v-if="pest.image"
				class="rounded-xl overflow-hidden bg-slate-100 max-h-72 flex justify-center border border-slate-200/70"
			>
				<img
					:src="getAssetUrl(pest.image)"
					:alt="pest.title"
					class="w-full h-full object-contain p-2"
				/>
			</div>

			<div v-if="pest.detailHtml" v-html="pest.detailHtml" />
		</div>

		<template #footer>
			<div class="flex flex-wrap items-center justify-end gap-3">
				<ButtonOutline
					type="button"
					add-class="py-2 px-5 text-xs sm:text-sm"
					@click="$emit('close')"
				>
					Cerrar
				</ButtonOutline>
				<ButtonPrimary
					:href="whatsappUrl"
					target="_blank"
					rel="noopener noreferrer"
					add-class="py-2.5 px-6 text-xs sm:text-sm"
				>
					Solicitar control
				</ButtonPrimary>
			</div>
		</template>
	</BaseModal>
</template>

<style scoped>
.pest-modal-content :deep(h5) {
  font-size: 1.05rem;
  font-weight: 700;
  color: #0B132A;
  margin-top: 1.25rem;
  margin-bottom: 0.45rem;
  padding-left: 0.65rem;
  border-left: 3px solid #F53855;
}

.pest-modal-content :deep(h6) {
  font-size: 0.92rem;
  font-weight: 600;
  font-style: italic;
  color: #F53855;
  margin-top: 0.6rem;
  margin-bottom: 0.35rem;
}

.pest-modal-content :deep(p) {
  margin-bottom: 0.8rem;
}

.pest-modal-content :deep(li) {
  margin-left: 1.25rem;
  list-style-type: disc;
  margin-bottom: 0.4rem;
}

.pest-modal-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 0.85rem 0 1.1rem;
  font-size: 0.85rem;
}

.pest-modal-content :deep(td) {
  border: 1px solid #e2e8f0;
  padding: 0.4rem 0.6rem;
}
</style>
