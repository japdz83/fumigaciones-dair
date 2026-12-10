<script setup>
import { reactive, ref } from 'vue'
import { sendContactMessage } from '@/services/api-contacto'
import ButtonPrimary from '@/components/common/ButtonPrimary.vue'

const props = defineProps({
  formConfig: {
    type: Object,
    default: () => ({})
  }
})

const form = reactive({
  name: '',
  email: '',
  subject: '',
  phone: '',
  message: ''
})

const validationError = ref('')
const statusType = ref('') // 'success' | 'error'
const statusMessage = ref('')
const isSubmitting = ref(false)

function resetForm() {
  form.name = ''
  form.email = ''
  form.subject = ''
  form.phone = ''
  form.message = ''
}

async function handleSubmit() {
  validationError.value = ''
  statusType.value = ''
  statusMessage.value = ''

  if (form.name.trim().length < 4) {
    validationError.value = 'Por favor ingrese al menos 4 caracteres en su nombre.'
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.email.trim())) {
    validationError.value = 'Por favor introduzca una dirección de correo electrónico válida.'
    return
  }

  if (form.subject.trim().length < 4) {
    validationError.value = 'Por favor ingrese un asunto válido.'
    return
  }

  if (form.phone.trim().length < 4) {
    validationError.value = 'Por favor ingrese un número de teléfono válido.'
    return
  }

  if (form.message.trim().length < 2) {
    validationError.value = 'Por favor escriba un mensaje.'
    return
  }

  isSubmitting.value = true
  try {
    const response = await sendContactMessage({ ...form })
    if (response.ok) {
      statusType.value = 'success'
      statusMessage.value = props.formConfig.successMessage || 'Tu mensaje ha sido enviado. ¡Gracias!'
      resetForm()
    } else {
      statusType.value = 'error'
      statusMessage.value = props.formConfig.errorMessage || 'No se pudo enviar tu mensaje.'
    }
  } catch (error) {
    console.error(error)
    statusType.value = 'error'
    statusMessage.value = props.formConfig.errorMessage || 'Ocurrió un error al enviar el mensaje.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
	<div
		class="bg-white rounded-2xl border border-slate-200/80 hover:border-[#F53855]/35 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300"
	>
		<form class="space-y-4" novalidate @submit.prevent="handleSubmit">
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<input
					v-model="form.name"
					type="text"
					:placeholder="formConfig.fields?.namePlaceholder || 'Tu Nombre'"
					class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B132A] focus:border-[#F53855] focus:ring-2 focus:ring-[#F53855]/15 focus:outline-none transition"
				/>

				<input
					v-model="form.email"
					type="email"
					:placeholder="formConfig.fields?.emailPlaceholder || 'Tu Email'"
					class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B132A] focus:border-[#F53855] focus:ring-2 focus:ring-[#F53855]/15 focus:outline-none transition"
				/>
			</div>

			<input
				v-model="form.subject"
				type="text"
				:placeholder="formConfig.fields?.subjectPlaceholder || 'Asunto'"
				class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B132A] focus:border-[#F53855] focus:ring-2 focus:ring-[#F53855]/15 focus:outline-none transition"
			/>

			<input
				v-model="form.phone"
				type="text"
				:placeholder="formConfig.fields?.phonePlaceholder || 'Teléfonos'"
				class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B132A] focus:border-[#F53855] focus:ring-2 focus:ring-[#F53855]/15 focus:outline-none transition"
			/>

			<textarea
				v-model="form.message"
				rows="5"
				:placeholder="formConfig.fields?.messagePlaceholder || 'Mensaje'"
				class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B132A] focus:border-[#F53855] focus:ring-2 focus:ring-[#F53855]/15 focus:outline-none resize-y transition"
			/>

			<p
				v-if="validationError"
				class="text-sm text-[#F53855] font-medium"
			>
				{{ validationError }}
			</p>

			<div
				v-if="statusMessage"
				:class="[
          'rounded-xl px-4 py-3 text-sm font-medium',
          statusType === 'success'
            ? 'bg-[#FFECEC] text-[#0B132A] border border-[#F53855]/30'
            : 'bg-rose-50 text-rose-800 border border-rose-200'
        ]"
			>
				{{ statusMessage }}
			</div>

			<div class="pt-2 text-center sm:text-left">
				<ButtonPrimary
					type="submit"
					:disabled="isSubmitting"
					add-class="px-7 py-2.5 text-sm disabled:opacity-60"
				>
					{{ isSubmitting ? (formConfig.sendingLabel || 'Enviando...') : (formConfig.submitLabel || 'Enviar mensaje') }}
				</ButtonPrimary>
			</div>
		</form>
	</div>
</template>
