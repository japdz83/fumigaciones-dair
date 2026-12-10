<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: {
    type: String,
    default: ''
  },
  items: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
	<section class="bg-slate-100 border-b border-slate-200 py-5">
		<div
			class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3"
		>
			<h1 class="text-2xl sm:text-3xl font-bold text-slate-800">
				{{ title }}
			</h1>

			<nav aria-label="Breadcrumb">
				<ol class="flex items-center gap-2 text-sm text-slate-600">
					<li
						v-for="(item, idx) in items"
						:key="item.label"
						class="flex items-center gap-2"
					>
						<RouterLink
							v-if="item.to"
							:to="item.to"
							class=" text-[#D92643] hover:underline font-medium"
						>
							{{ item.label }}
						</RouterLink>
						<span
							v-else
							class="text-slate-500"
							>{{ item.label }}</span
						>
						<span
							v-if="idx < items.length - 1"
							class="text-slate-400"
							>/</span
						>
					</li>
				</ol>
			</nav>
		</div>
	</section>
</template>
