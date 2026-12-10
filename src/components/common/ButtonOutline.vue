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
  'inline-flex items-center justify-center font-medium tracking-wide py-2 px-5 sm:px-8 border border-[#F53855] text-[#F53855] bg-white rounded-full hover:bg-[#F53855] hover:text-white hover:shadow-brand active:scale-[0.99] disabled:opacity-60 transition-all duration-200 outline-none cursor-pointer',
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
