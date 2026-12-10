<script setup>
import { onMounted, ref } from 'vue'
import { getCommercialIndustrialServicesData } from '@/services/api-servicios'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import ServiceIntroBanner from '@/components/servicios/ServiceIntroBanner.vue'
import ServiceDetailCard from '@/components/servicios/ServiceDetailCard.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'

const serviceData = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const whatsappUrl = 'https://api.whatsapp.com/send?phone=584127081929'

onMounted(async () => {
  try {
    const response = await getCommercialIndustrialServicesData()
    if (response.ok) {
      serviceData.value = response.data
      if (response.data?.seo?.title) {
        document.title = response.data.seo.title
      }
    } else {
      errorMessage.value = 'No se pudo cargar la información de servicios residenciales.'
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Ocurrió un error al consultar los servicios.'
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
			Cargando servicios residenciales...
		</div>

		<div
			v-else-if="errorMessage"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#F53855] font-medium"
		>
			{{ errorMessage }}
		</div>

		<template v-else-if="serviceData">
			<PageBreadcrumb
				:title="serviceData.breadcrumb?.title"
				:items="serviceData.breadcrumb?.items"
			/>

			<ServiceIntroBanner :intro="serviceData.intro" />

			<section
				v-if="serviceData.details?.length"
				class="py-12 sm:py-16 bg-[#F8F8F8]"
			>
				<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
						<ScrollReveal
							v-for="(item, index) in serviceData.details"
							:key="item.id"
							:delay="(index % 2) * 100"
						>
							<ServiceDetailCard :service="item" />
						</ScrollReveal>
					</div>

					<ScrollReveal :delay="150" class="mt-14">
						<div
							class="bg-white rounded-2xl border border-slate-200/80 shadow-md px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
						>
							<div class="space-y-1">
								<h3
									class="text-lg sm:text-xl font-bold text-[#0B132A]"
								>
									¿Deseas programar este servicio o solicitar
									presupuesto?
								</h3>
								<p class="text-sm text-[#4F5665]">
									Contáctanos directamente y un especialista
									te orientará según tu espacio.
								</p>
							</div>
							<ButtonPrimary
								:href="whatsappUrl"
								target="_blank"
								rel="noopener noreferrer"
								add-class="shrink-0"
							>
								Solicitar cotización
							</ButtonPrimary>
						</div>
					</ScrollReveal>
				</div>
			</section>
		</template>
	</div>
</template>
