<script setup>
import { RouterLink } from 'vue-router'
import { getAssetUrl } from '@/utils/asset'

defineProps({
  company: {
    type: Object,
    default: () => ({})
  },
  contact: {
    type: Object,
    default: () => ({})
  },
  footerLinks: {
    type: Object,
    default: () => ({ usefulLinks: [], servicesLinks: [] })
  },
  socialLinks: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
	<footer class="bg-[#F53855] text-white mt-auto">
		<div
			class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
		>
			<!-- Enlaces útiles -->
			<div>
				<h4
					class="text-white font-semibold text-base mb-4 pb-2 border-b border-white/25"
				>
					Enlaces útiles
				</h4>
				<ul class="space-y-2.5 text-sm text-white/90">
					<li
						v-for="link in footerLinks.usefulLinks"
						:key="link.label"
					>
						<RouterLink
							:to="link.to"
							class="hover:text-[#FFECEC] transition-colors"
						>
							› {{ link.label }}
						</RouterLink>
					</li>
				</ul>
			</div>

			<!-- Nuestros Servicios -->
			<div>
				<h4
					class="text-white font-semibold text-base mb-4 pb-2 border-b border-white/25"
				>
					Nuestros Servicios
				</h4>
				<ul class="space-y-2.5 text-sm text-white/90">
					<li
						v-for="service in footerLinks.servicesLinks"
						:key="service.label"
					>
						<RouterLink
							:to="service.to"
							class="hover:text-[#FFECEC] transition-colors"
						>
							› {{ service.label }}
						</RouterLink>
					</li>
				</ul>
			</div>

			<!-- Contáctanos -->
			<div>
				<h4
					class="text-white font-semibold text-base mb-4 pb-2 border-b border-white/25"
				>
					Contáctanos
				</h4>
				<div class="space-y-3 text-sm leading-relaxed text-white/90">
					<p v-if="contact.addressLines?.length">
						<span
							v-for="(line, idx) in contact.addressLines"
							:key="idx"
							class="block"
						>
							{{ line }}
						</span>
					</p>

					<div v-if="contact.phones?.length">
						<strong class="text-white">Teléfono:</strong>
						<p class="text-white/90">
							{{ contact.phones.join(' / ') }}
						</p>
						<p
							v-if="contact.whatsapp?.display"
							class="text-[#FFECEC] font-semibold mt-1"
						>
							{{ contact.whatsapp.label }}:
							{{ contact.whatsapp.display }}
						</p>
					</div>

					<p v-if="contact.email">
						<strong class="text-white">Email:</strong>
						{{ contact.email }}
					</p>
				</div>
			</div>

			<!-- Sobre Nosotros + Redes -->
			<div>
				<h3 class="text-white font-bold text-lg mb-3">
					Sobre Nosotros
				</h3>
				<p class="text-sm leading-relaxed text-white/90">
					{{ company.aboutSummary }}
				</p>

				<div
					v-if="socialLinks.length"
					class="flex items-center gap-3 mt-5"
				>
					<a
						v-for="social in socialLinks"
						:key="social.name"
						:href="social.url"
						target="_blank"
						rel="noopener noreferrer"
						:aria-label="social.name"
						class="w-10 h-10 rounded-full bg-white hover:bg-[#FFECEC] shadow-xs hover:shadow-md flex items-center justify-center p-2 transition-all duration-200 hover:-translate-y-0.5"
					>
						<img
							:src="getAssetUrl(social.icon)"
							:alt="social.name"
							class="w-full h-full object-contain"
						/>
					</a>
				</div>
			</div>
		</div>

		<!-- Copyright -->
		<div
			class="bg-[#D92643] border-t border-white/20 py-5 px-4 text-center text-xs text-white/90"
		>
			<div class="max-w-7xl mx-auto">&copy; {{ company.copyright }}</div>
		</div>
	</footer>
</template>
