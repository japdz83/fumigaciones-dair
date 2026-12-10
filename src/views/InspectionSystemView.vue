<script setup>
import { onMounted, ref } from 'vue'
import { getInspectionSystemData } from '@/services/api-servicios'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import ServiceArticleCard from '@/components/servicios/ServiceArticleCard.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'

const pageData = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const whatsappUrl = 'https://api.whatsapp.com/send?phone=584127081929'

onMounted(async () => {
  try {
    const response = await getInspectionSystemData()
    if (response.ok) {
      pageData.value = response.data
      if (response.data?.seo?.title) {
        document.title = response.data.seo.title
      }
    } else {
      errorMessage.value = 'No se pudo cargar la información del sistema de inspecciones.'
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Ocurrió un error al consultar el sistema de inspecciones.'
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
			Cargando sistema de inspecciones...
		</div>

		<div
			v-else-if="errorMessage"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#F53855] font-medium"
		>
			{{ errorMessage }}
		</div>

		<template v-else-if="pageData">
			<PageBreadcrumb
				:title="pageData.breadcrumb?.title"
				:items="pageData.breadcrumb?.items"
			/>

			<section class="py-12 sm:py-16 bg-[#F8F8F8]">
				<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
					<ScrollReveal>
						<div class="relative z-10">
							<ServiceArticleCard :article="pageData.article" />
						</div>
					</ScrollReveal>

					<!-- Sombra difuminada ambiental de la plantilla -->
					<div
						aria-hidden="true"
						class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-11/12 rounded-xl h-48 top-12 inset-x-0 mx-auto pointer-events-none"
						style="filter: blur(114px)"
					/>

					<ScrollReveal :delay="150" class="mt-12">
						<div
							class="bg-white rounded-2xl border border-slate-200/80 shadow-md px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
						>
							<div class="space-y-1">
								<h3
									class="text-lg sm:text-xl font-bold text-[#0B132A]"
								>
									¿Desea coordinar una inspección previa o un
									plan de visitas?
								</h3>
								<p class="text-sm text-[#4F5665]">
									Nuestros técnicos evalúan su espacio y
									diseñan el programa de control adecuado.
								</p>
							</div>
							<ButtonPrimary
								:href="whatsappUrl"
								target="_blank"
								rel="noopener noreferrer"
								add-class="shrink-0"
							>
								Solicitar inspección
							</ButtonPrimary>
						</div>
					</ScrollReveal>
				</div>
			</section>
		</template>
	</div>
</template>
