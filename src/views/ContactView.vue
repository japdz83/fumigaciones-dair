<script setup>
import { onMounted, ref } from 'vue'
import { getContactData } from '@/services/api-contacto'
import { getAssetUrl } from '@/utils/asset'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import ContactInfoCards from '@/components/contacto/ContactInfoCards.vue'
import ContactFormCard from '@/components/contacto/ContactFormCard.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'

const contactData = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    const response = await getContactData()
    if (response.ok) {
      contactData.value = response.data
      if (response.data?.seo?.title) {
        document.title = response.data.seo.title
      }
    } else {
      errorMessage.value = 'No se pudo cargar la información de contacto.'
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Ocurrió un error al consultar la información de contacto.'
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
			Cargando información de contacto...
		</div>

		<div
			v-else-if="errorMessage"
			class="max-w-7xl mx-auto px-4 py-20 text-center text-[#F53855] font-medium"
		>
			{{ errorMessage }}
		</div>

		<template v-else-if="contactData">
			<PageBreadcrumb
				:title="contactData.breadcrumb?.title"
				:items="contactData.breadcrumb?.items"
			/>

			<section class="py-12 sm:py-16 bg-white">
				<div
					class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative"
				>
					<div class="lg:col-span-6 relative z-10">
						<ScrollReveal :delay="60">
							<ContactInfoCards :info="contactData.info" />
						</ScrollReveal>
					</div>

					<div class="lg:col-span-6 relative z-10">
						<ScrollReveal :delay="120">
							<ContactFormCard :form-config="contactData.form" />
						</ScrollReveal>
					</div>

					<div
						aria-hidden="true"
						class="hidden sm:block absolute bg-[#0B132A] opacity-5 w-11/12 rounded-xl h-44 top-8 inset-x-0 mx-auto pointer-events-none"
						style="filter: blur(114px)"
					/>
				</div>
			</section>

			<section
				v-if="contactData.recognition?.image"
				class="py-10 bg-[#F8F8F8] border-t border-slate-200/80"
			>
				<ScrollReveal :delay="140">
					<div
						class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center"
					>
						<img
							:src="getAssetUrl(contactData.recognition.image)"
							:alt="contactData.recognition.imageAlt || 'Reconocimiento'"
							class="max-h-40 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
						/>
					</div>
				</ScrollReveal>
			</section>
		</template>
	</div>
</template>
