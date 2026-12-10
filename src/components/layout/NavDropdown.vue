<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

defineProps({
  item: {
    type: Object,
    required: true
  }
})

const route = useRoute()
const isOpen = ref(false)

const isChildActive = (children = []) =>
  children.some((child) => route.path === child.to)
</script>

<template>
	<li
		class="relative"
		@mouseenter="isOpen = true"
		@mouseleave="isOpen = false"
	>
		<button
			type="button"
			class="flex items-center gap-1 py-2 text-sm font-medium transition-colors animation-hover cursor-pointer"
			:class="isChildActive(item.children) ? 'text-[#F53855] animation-active font-semibold' : 'text-[#4F5665] hover:text-[#F53855]'"
			@click="isOpen = !isOpen"
		>
			<span>{{ item.label }}</span>
			<span
				class="text-xs transition-transform duration-200"
				:class="{ 'rotate-180': isOpen }"
			>
				▾
			</span>
		</button>

		<ul
			v-show="isOpen"
			class="lg:absolute lg:left-0 lg:top-full lg:w-64 lg:rounded-xl lg:bg-white lg:shadow-lg lg:border lg:border-slate-200/80 py-2 pl-4 lg:pl-0 z-30"
		>
			<li v-for="child in item.children" :key="child.to">
				<RouterLink
					:to="child.to"
					class="block px-4 py-2 text-sm transition-colors"
					:class="route.path === child.to ? 'bg-[#FFECEC] text-[#F53855] font-semibold' : 'text-[#4F5665] hover:bg-slate-50 hover:text-[#F53855]'"
					@click="isOpen = false"
				>
					{{ child.label }}
				</RouterLink>
			</li>
		</ul>
	</li>
</template>
