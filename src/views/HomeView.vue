<script setup>
import { onMounted, ref } from 'vue'
import { getHomeData } from '@/services/api-home'
import HeroSlider from '@/components/home/HeroSlider.vue'
import IntroServicesSection from '@/components/home/IntroServicesSection.vue'
import FeaturedClientsSection from '@/components/home/FeaturedClientsSection.vue'
import RecognitionSection from '@/components/home/RecognitionSection.vue'
import VideoShowcaseSection from '@/components/home/VideoShowcaseSection.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'

const homeData = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')
const whatsappUrl = 'https://api.whatsapp.com/send?phone=584127081929'

onMounted(async () => {
  try {
    const response = await getHomeData()
    if (response.ok) {
      homeData.value = response.data
      if (response.data?.seo?.title) {
        document.title = response.data.seo.title
      }
    } else {
      errorMessage.value = 'No se pudo cargar la información de inicio.'
    }
  } catch {
    errorMessage.value = 'Ocurrió un error al consultar los datos del inicio.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
	<div class="bg-white">
		<div
			v-if="isLoading"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#4F5665]"
		>
			Cargando inicio...
		</div>

		<div
			v-else-if="errorMessage"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#F53855] font-medium"
		>
			{{ errorMessage }}
		</div>

		<template v-else-if="homeData">
			<HeroSlider :slides="homeData.heroSlides" />

			<ScrollReveal :delay="80">
				<IntroServicesSection :services="homeData.introServices" />
			</ScrollReveal>

			<ScrollReveal :delay="100">
				<FeaturedClientsSection
					:clients-section="homeData.clientsSection"
				/>
			</ScrollReveal>

			<ScrollReveal :delay="120">
				<RecognitionSection :recognition="homeData.recognition" />
			</ScrollReveal>

			<ScrollReveal :delay="140">
				<VideoShowcaseSection :video-section="homeData.videoSection" />
			</ScrollReveal>

			<!-- Call to Action debajo del video -->
			<section
				class="py-12 sm:py-16 bg-[#F8F8F8] border-t border-slate-200/70"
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
									Atención inmediata
								</span>
								<h3
									class="text-lg sm:text-xl font-bold text-[#0B132A]"
								>
									¿Listo para proteger tu hogar, comercio o
									industria?
								</h3>
								<p class="text-sm text-[#4F5665]">
									Solicita tu inspección o cotización directa
									con nuestro equipo técnico.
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
