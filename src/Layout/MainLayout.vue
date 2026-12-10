<script setup>
import { onMounted, ref } from 'vue'
import NavbarHeader from '@/components/layout/NavbarHeader.vue'
import FooterSection from '@/components/layout/FooterSection.vue'
import { getSiteConfig } from '@/services/api-site'

const siteData = ref(null)
const isLoading = ref(true)

onMounted(async () => {
  try {
    const response = await getSiteConfig()
    if (response.ok) {
      siteData.value = response.data
    }
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
	<div class="min-h-screen flex flex-col bg-white text-slate-800">
		<NavbarHeader
			v-if="siteData"
			:company="siteData.company"
			:navigation="siteData.navigation"
			:whatsapp="siteData.contact?.whatsapp"
		/>

		<main class="flex-1">
			<slot />
		</main>

		<FooterSection
			v-if="siteData"
			:company="siteData.company"
			:contact="siteData.contact"
			:footer-links="siteData.footerLinks"
			:social-links="siteData.socialLinks"
		/>
	</div>
</template>
