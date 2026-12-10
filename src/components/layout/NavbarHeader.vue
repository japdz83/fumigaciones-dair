<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import NavDropdown from './NavDropdown.vue'
import ButtonOutline from '@/components/common/ButtonOutline.vue'
import { getAssetUrl } from '@/utils/asset'

defineProps({
  company: {
    type: Object,
    default: () => ({})
  },
  navigation: {
    type: Array,
    default: () => []
  },
  whatsapp: {
    type: Object,
    default: () => ({})
  }
})

const route = useRoute()
const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
	<header
		:class="[
      'sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-slate-200/80 transition-all duration-300',
      isScrolled ? 'shadow-md' : 'shadow-xs'
    ]"
	>
		<div
			class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
		>
			<!-- Logo -->
			<RouterLink to="/" class="flex items-center gap-3 shrink-0">
				<img
					v-if="company.logo"
					:src="getAssetUrl(company.logo)"
					:alt="company.name || 'Logo'"
					class="h-12 w-auto object-contain rounded-md"
				/>
			</RouterLink>

			<!-- Navegación Desktop -->
			<nav class="hidden lg:flex items-center gap-6">
				<ul class="flex items-center gap-6">
					<template v-for="item in navigation" :key="item.label">
						<NavDropdown
							v-if="item.children?.length"
							:item="item"
						/>
						<li v-else>
							<RouterLink
								:to="item.to"
								class="py-2 text-sm font-medium transition-colors animation-hover"
								:class="route.path === item.to ? 'text-[#F53855] animation-active font-semibold' : 'text-[#4F5665] hover:text-[#F53855]'"
							>
								{{ item.label }}
							</RouterLink>
						</li>
					</template>
				</ul>

				<!-- CTA WhatsApp con ButtonOutline -->
				<ButtonOutline
					v-if="whatsapp?.url"
					:href="whatsapp.url"
					target="_blank"
					rel="noopener noreferrer"
					add-class="text-xs px-4 py-2 gap-2"
				>
					<span
						>{{ whatsapp.ctaText || 'Cotizaciones via WhatsApp' }}</span
					>
					<img
						v-if="whatsapp.icon"
						:src="getAssetUrl(whatsapp.icon)"
						alt="WhatsApp"
						class="w-5 h-5 object-contain"
					/>
				</ButtonOutline>
			</nav>

			<!-- Botón Menú Móvil -->
			<button
				type="button"
				class="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#0B132A] hover:bg-[#FFECEC] hover:text-[#F53855] transition-colors cursor-pointer"
				aria-label="Abrir menú"
				@click="mobileMenuOpen = !mobileMenuOpen"
			>
				<span class="text-xl">{{ mobileMenuOpen ? '✕' : '☰' }}</span>
			</button>
		</div>

		<!-- Menú Móvil -->
		<div
			v-show="mobileMenuOpen"
			class="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 shadow-md"
		>
			<ul class="space-y-2">
				<template v-for="item in navigation" :key="item.label">
					<NavDropdown v-if="item.children?.length" :item="item" />
					<li v-else>
						<RouterLink
							:to="item.to"
							class="block py-2 px-3 rounded-lg text-sm font-medium transition-colors"
							:class="route.path === item.to ? 'bg-[#FFECEC] text-[#F53855] font-semibold' : 'text-[#4F5665] hover:bg-slate-50 hover:text-[#F53855]'"
							@click="mobileMenuOpen = false"
						>
							{{ item.label }}
						</RouterLink>
					</li>
				</template>
			</ul>

			<ButtonOutline
				v-if="whatsapp?.url"
				:href="whatsapp.url"
				target="_blank"
				rel="noopener noreferrer"
				add-class="w-full text-sm py-2.5 gap-2"
			>
				<span
					>{{ whatsapp.ctaText || 'Cotizaciones via WhatsApp' }}</span
				>
				<img
					v-if="whatsapp.icon"
					:src="getAssetUrl(whatsapp.icon)"
					alt="WhatsApp"
					class="w-5 h-5 object-contain"
				/>
			</ButtonOutline>
		</div>
	</header>
</template>
