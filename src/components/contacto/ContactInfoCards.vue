<script setup>
import { getAssetUrl } from '@/utils/asset'

defineProps({
  info: {
    type: Object,
    required: true
  }
})
</script>

<template>
	<div v-if="info" class="space-y-4">
		<!-- Dirección -->
		<div
			v-if="info.address"
			class="bg-white rounded-2xl border border-slate-200/80 hover:border-[#F53855]/35 p-6 shadow-sm hover:shadow-md transition-all duration-300"
		>
			<h2 class="text-lg font-bold text-[#0B132A] mb-2">
				{{ info.address.title }}
			</h2>
			<p class="text-sm text-[#4F5665] leading-relaxed">
				{{ info.address.value }}
			</p>
		</div>

		<!-- Email y Teléfonos -->
		<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
			<div
				v-if="info.email"
				class="bg-white rounded-2xl border border-slate-200/80 hover:border-[#F53855]/35 p-6 shadow-sm hover:shadow-md transition-all duration-300"
			>
				<h2 class="text-lg font-bold text-[#0B132A] mb-2">
					{{ info.email.title }}
				</h2>
				<a
					:href="`mailto:${info.email.value}`"
					class="text-sm text-[#F53855] hover:text-[#E02442] font-semibold break-all transition-colors"
				>
					{{ info.email.value }}
				</a>
			</div>

			<div
				v-if="info.phones"
				class="bg-white rounded-2xl border border-slate-200/80 hover:border-[#F53855]/35 p-6 shadow-sm hover:shadow-md transition-all duration-300"
			>
				<h2 class="text-lg font-bold text-[#0B132A] mb-2">
					{{ info.phones.title }}
				</h2>
				<div class="space-y-1 text-sm text-[#4F5665]">
					<p v-for="phone in info.phones.numbers" :key="phone">
						<a
							:href="`tel:${phone}`"
							class="hover:text-[#F53855] transition-colors"
						>
							{{ phone }}
						</a>
					</p>
					<p v-if="info.phones.whatsapp" class="pt-2">
						<a
							:href="info.phones.whatsapp.url"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-block text-[#F53855] hover:text-[#E02442] font-semibold leading-snug transition-colors"
						>
							{{ info.phones.whatsapp.label }}
						</a>
					</p>
				</div>
			</div>
		</div>

		<!-- Redes sociales -->
		<div
			v-if="info.socialLinks?.length"
			class="bg-white rounded-2xl border border-slate-200/80 hover:border-[#F53855]/35 p-5 shadow-sm transition-all duration-300"
		>
			<div
				class="flex flex-wrap items-center justify-center sm:justify-start gap-4"
			>
				<a
					v-for="social in info.socialLinks"
					:key="social.id"
					:href="social.url"
					target="_blank"
					rel="noopener noreferrer"
					:aria-label="social.name"
					:title="social.name"
					class="w-11 h-11 rounded-xl bg-[#F8F8F8] hover:bg-[#FFECEC] border border-slate-200/80 hover:border-[#F53855]/40 flex items-center justify-center p-1.5 transition-all duration-200 hover:-translate-y-0.5"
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
</template>
