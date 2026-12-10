<script setup>
import { onMounted, ref } from 'vue'
import { getNosotrosData } from '@/services/api-nosotros'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import AboutMainSection from '@/components/about/AboutMainSection.vue'
import AboutClientsGrid from '@/components/about/AboutClientsGrid.vue'
import AboutFactsSection from '@/components/about/AboutFactsSection.vue'
import RecognitionSection from '@/components/home/RecognitionSection.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'

const aboutData = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const whatsappUrl = 'https://api.whatsapp.com/send?phone=584127081929'

onMounted(async () => {
  try {
    const response = await getNosotrosData()
    if (response.ok) {
      aboutData.value = response.data
      if (response.data?.seo?.title) {
        document.title = response.data.seo.title
      }
    } else {
      errorMessage.value = 'No se pudo cargar la información de Quiénes Somos.'
    }
  } catch {
    errorMessage.value = 'Ocurrió un error al consultar los datos.'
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
			Cargando información...
		</div>

		<div
			v-else-if="errorMessage"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#F53855] font-medium"
		>
			{{ errorMessage }}
		</div>

		<template v-else-if="aboutData">
			<PageBreadcrumb
				:title="aboutData.breadcrumb?.title"
				:items="aboutData.breadcrumb?.items"
			/>

			<ScrollReveal :delay="60">
				<AboutMainSection :about="aboutData.about" />
			</ScrollReveal>

			<ScrollReveal :delay="100">
				<AboutClientsGrid :clients="aboutData.clients" />
			</ScrollReveal>

			<ScrollReveal :delay="120">
				<AboutFactsSection :facts="aboutData.facts" />
			</ScrollReveal>

			<ScrollReveal :delay="140">
				<RecognitionSection :recognition="aboutData.recognition" />
			</ScrollReveal>

			<!-- Call to Action final -->
			<section
				class="py-12 sm:py-16 bg-[#F8F8F8] border-t border-slate-200/80"
			>
				<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
					<ScrollReveal :delay="160">
						<div
							class="relative z-10 bg-white rounded-2xl border border-slate-200/80 hover:border-[#F53855]/30 shadow-md px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-colors"
						>
							<div class="space-y-1">
								<span
									class="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F53855] bg-[#FFECEC] px-2.5 py-0.5 rounded-full mb-1"
								>
									Experiencia y respaldo
								</span>
								<h3
									class="text-lg sm:text-xl font-bold text-[#0B132A]"
								>
									¿Quieres conocer más sobre nuestros planes o
									solicitar una visita?
								</h3>
								<p class="text-sm text-[#4F5665]">
									Comunícate con nuestro equipo y recibe
									asesoría técnica personalizada.
								</p>
							</div>

							<ButtonPrimary
								:href="whatsappUrl"
								target="_blank"
								rel="noopener noreferrer"
								add-class="shrink-0"
							>
								Contactar ahora
							</ButtonPrimary>
						</div>
					</ScrollReveal>

					<div
						aria-hidden="true"
						class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-11/12 rounded-xl h-40 top-6 inset-x-0 mx-auto pointer-events-none"
						style="filter: blur(114px)"
					/>
				</div>
			</section>
		</template>
	</div>
</template>
