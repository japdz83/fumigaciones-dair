<script setup>
import { watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  header: { type: String, default: '' },
  width: { type: String, default: '768px' }
})

const emit = defineEmits(['update:visible', 'close'])

const cerrar = () => {
  emit('update:visible', false)
  emit('close')
}

const manejarKeydown = (e) => {
  if (e.key === 'Escape' && props.visible) {
    cerrar()
  }
}

watch(
  () => props.visible,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : ''
  }
)

onMounted(() => globalThis.addEventListener('keydown', manejarKeydown))
onUnmounted(() => {
  globalThis.removeEventListener('keydown', manejarKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
	<Teleport to="body">
		<Transition name="modal-fade">
			<div
				v-if="visible"
				class="custom-modal-overlay"
				role="dialog"
				aria-modal="true"
				@click.self="cerrar"
			>
				<div
					class="custom-modal-container"
					:style="{ maxWidth: width }"
				>
					<!-- Encabezado -->
					<div class="custom-modal-header">
						<slot name="header">
							<h5 class="m-0 font-bold text-xl text-slate-800">
								{{ header }}
							</h5>
						</slot>
						<button
							type="button"
							class="btn-close-modal"
							aria-label="Cerrar"
							@click="cerrar"
						>
							<svg
								class="w-5 h-5"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</div>

					<!-- Cuerpo -->
					<div class="custom-modal-body">
						<slot />
					</div>

					<!-- Pie de página (Opcional) -->
					<div v-if="$slots.footer" class="custom-modal-footer">
						<slot name="footer" />
					</div>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<style scoped>
.custom-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.custom-modal-container {
  width: 100%;
  background: #ffffff;
  border-radius: 14px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.05);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e5e7eb;
}

.custom-modal-header {
  padding: 1.15rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.btn-close-modal {
  background: transparent;
  border: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 50%;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, color 0.2s;
}

.btn-close-modal:hover {
  background: #f3f4f6;
  color: #111827;
}

.custom-modal-body {
  padding: 1.5rem;
  overflow-y: auto;
}

.custom-modal-footer {
  padding: 0.9rem 1.5rem;
  border-top: 1px solid #f3f4f6;
  background: #f9fafb;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .custom-modal-container {
  animation: modal-pop 0.25s ease-out;
}

@keyframes modal-pop {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
