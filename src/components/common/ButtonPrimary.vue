<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'button'
  },
  to: {
    type: [String, Object],
    default: null
  },
  href: {
    type: String,
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  },
  addClass: {
    type: String,
    default: ''
  }
})

const baseClasses = computed(() => [
  'inline-flex items-center justify-center py-3 lg:py-4 px-10 lg:px-14 text-white font-semibold rounded-lg bg-[#F53855] hover:bg-[#E02442] hover:shadow-brand-md active:scale-[0.99] disabled:opacity-60 transition-all duration-200 outline-none cursor-pointer',
  props.addClass
])
</script>

<template>
	<RouterLink v-if="to" :to="to" :class="baseClasses">
		<slot />
	</RouterLink>

	<a v-else-if="href" :href="href" :class="baseClasses">
		<slot />
	</a>

	<button v-else :type="type" :disabled="disabled" :class="baseClasses">
		<slot />
	</button>
</template>
