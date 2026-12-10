<script setup>
import { onMounted, ref } from 'vue'
import { getPlagasPageData } from '@/services/api-plagas.js'
import { getAssetUrl } from '@/utils/asset'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import PestCard from '@/components/plagas/PestCard.vue'
import BaseModal from '@/components/common/BaseModal.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'
import ButtonOutline from '@/components/common/ButtonOutline.vue'

const pestsData = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const selectedPest = ref(null)
const modalVisible = ref(false)
const whatsappUrl = 'https://api.whatsapp.com/send?phone=584127081929'

function openPestModal(pest) {
  selectedPest.value = pest
  modalVisible.value = true
}

function closePestModal() {
  modalVisible.value = false
}

function handleModalAfterClose() {
  selectedPest.value = null
}

onMounted(async () => {
  try {
    const response = await getPlagasPageData()
    if (response.ok) {
      pestsData.value = response.data
      if (response.data?.seo?.title) {
        document.title = response.data.seo.title
      }
    } else {
      errorMessage.value = 'No se pudo cargar el catálogo de plagas.'
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Ocurrió un error al consultar el catálogo de plagas.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
	<div>
		<div
			v-if="isLoading"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#4F5665]"
		>
			Cargando catálogo de plagas...
		</div>

		<div
			v-else-if="errorMessage"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#F53855] font-medium"
		>
			{{ errorMessage }}
		</div>

		<template v-else-if="pestsData">
			<PageBreadcrumb
				:title="pestsData.breadcrumb?.title || 'Plagas'"
				:items="pestsData.breadcrumb?.items || []"
			/>

			<section class="py-12 sm:py-16 bg-[#F8F8F8]">
				<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
						<ScrollReveal
							v-for="(pest, index) in pestsData.pests || pestsData.items || []"
							:key="pest.id || pest.title"
							:delay="(index % 3) * 100"
						>
							<PestCard :pest="pest" @select="openPestModal" />
						</ScrollReveal>
					</div>

					<!-- Bloque CTA final -->
					<ScrollReveal :delay="150" class="mt-14">
						<div
							class="bg-white rounded-2xl border border-slate-200/80 shadow-md px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
						>
							<div class="space-y-1">
								<h3
									class="text-lg sm:text-xl font-bold text-[#0B132A]"
								>
									¿Identificaste alguna de estas plagas en tu
									hogar o empresa?
								</h3>
								<p class="text-sm text-[#4F5665]">
									Escríbenos por WhatsApp para recibir
									orientación y un plan de control adaptado.
								</p>
							</div>
							<ButtonPrimary
								:href="whatsappUrl"
								target="_blank"
								rel="noopener noreferrer"
								add-class="shrink-0"
							>
								Consultar por WhatsApp
							</ButtonPrimary>
						</div>
					</ScrollReveal>
				</div>
			</section>

			<!-- Modal de detalle técnico completo -->
			<BaseModal
				v-model:visible="modalVisible"
				:header="selectedPest?.title || 'Detalle de plaga'"
				width="820px"
				@close="handleModalAfterClose"
			>
				<div
					v-if="selectedPest"
					:key="selectedPest.id"
					class="space-y-5 text-sm sm:text-base text-[#4F5665] leading-relaxed pest-detail-content"
				>
					<div
						v-if="selectedPest.image"
						class="w-full max-h-80 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center border border-slate-200/70"
					>
						<img
							:src="getAssetUrl(selectedPest.image)"
							:alt="selectedPest.title"
							class="max-h-80 w-auto object-contain p-3"
						/>
					</div>

					<div
						v-if="selectedPest.detailHtml"
						v-html="selectedPest.detailHtml"
					/>
					<p v-else>
						{{ selectedPest.summary }}
					</p>
				</div>

				<template #footer>
					<div class="flex flex-wrap items-center justify-end gap-3">
						<ButtonOutline
							type="button"
							add-class="py-2 px-5 text-xs sm:text-sm"
							@click="closePestModal"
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
	</div>
</template>

<style scoped>
.pest-detail-content :deep(h5) {
  font-size: 1.05rem;
  font-weight: 700;
  color: #0B132A;
  margin-top: 1.25rem;
  margin-bottom: 0.45rem;
  padding-left: 0.65rem;
  border-left: 3px solid #F53855;
}

.pest-detail-content :deep(h6) {
  font-size: 0.92rem;
  font-weight: 600;
  font-style: italic;
  color: #F53855;
  margin-top: 0.6rem;
  margin-bottom: 0.35rem;
}

.pest-detail-content :deep(p) {
  margin-bottom: 0.8rem;
}

.pest-detail-content :deep(li) {
  margin-left: 1.25rem;
  list-style-type: disc;
  margin-bottom: 0.4rem;
}

.pest-detail-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 0.85rem 0 1.1rem;
  font-size: 0.85rem;
}

.pest-detail-content :deep(td) {
  border: 1px solid #e2e8f0;
  padding: 0.4rem 0.6rem;
}
</style>
