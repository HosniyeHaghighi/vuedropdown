<script setup>
import { useSlots } from 'vue'

defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  label: String,
  error: String,
  type: {
    type: String,
    default: 'text',
  },
  rows: {
    type: [String, Number],
    default: 3,
  },
////////////////////////////////////////////////////////////////////////
  size: {
  type: String,
  default: 'md'
  },
})

const emit = defineEmits(['update:modelValue'])

const slots = useSlots()
const hasIcon = !!slots.icon
</script>

<template>
  <div
    class="input-wrapper"
  :class="[
///////////////////////////////////////////////////////////////////////
    `size-${size}`,
    { 'has-icon': hasIcon, 'has-error': error }
  ]"
  >
    <div v-if="hasIcon" class="icon-slot">
      <slot name="icon"></slot>
    </div>
    <textarea
      v-if="type === 'textarea'"
      :value="modelValue"
      @input="emit('update:modelValue', $event.target.value)"
      class="fancy-input"
      :rows="rows"
      placeholder=" "
    ></textarea>
    <input
      v-else
      :value="modelValue"
      @input="emit('update:modelValue', $event.target.value)"
      :type="type"
      class="fancy-input"
      placeholder=" "
    />

    <label class="floating-label">{{ label }}</label>

    <p v-if="error" class="error-message">{{ error }}</p>
  </div>
</template>


<style scoped>
.input-wrapper {
  position: relative;
  background: linear-gradient(145deg, #f8fafc, #f1f5f9);
  border-radius: 16px;
  border: 2px solid transparent;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.05),
    0 1px 3px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.input-wrapper::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
  border-radius: 16px;
}

.input-wrapper:hover {
  transform: translateY(-1px);
  box-shadow:
    0 8px 25px rgba(0, 0, 0, 0.1),
    0 4px 10px rgba(0, 0, 0, 0.05);
}

.input-wrapper:focus-within {
  background: #ffffff;
  border-color: #3b82f6;
  transform: translateY(-2px);
  box-shadow:
    0 12px 40px rgba(59, 130, 246, 0.15),
    0 8px 16px rgba(59, 130, 246, 0.1),
    0 0 0 4px rgba(59, 130, 246, 0.1);
}

.input-wrapper:focus-within::before {
  opacity: 0.05;
}

.input-wrapper.has-error {
  background: linear-gradient(145deg, #fef2f2, #fee2e2);
  border-color: #ef4444;
  box-shadow:
    0 4px 6px rgba(239, 68, 68, 0.1),
    0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input-wrapper.has-error::before {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  opacity: 0.05;
}

.fancy-input {
  width: 100%;
  border: none;
  background: transparent;
  padding: 20px 16px 8px 16px;
  font-size: 1rem;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  color: #1f2937;
  outline: none;
  caret-color: #3b82f6;
  line-height: 1.6;
  transition: all 0.2s ease;
}

.fancy-input::placeholder {
  color: transparent;
}

.fancy-input:focus {
  color: #111827;
}

textarea.fancy-input {
  resize: vertical;
  min-height: 80px;
}
.floating-label {
  position: absolute;
  top: 18px;
  left: 18px;
  font-size: 1rem;
  font-weight: 400;
  color: #6b7280;
  pointer-events: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: transparent;
  padding: 0 4px;
}

.fancy-input:focus ~ .floating-label,
.fancy-input:not(:placeholder-shown) ~ .floating-label {
  top: 8px;
  left: 18px;
  font-size: 0.75rem;
  font-weight: 500;
  color: #3b82f6;
  transform: translateY(-2px);
}

.input-wrapper.has-error .fancy-input:focus ~ .floating-label,
.input-wrapper.has-error .fancy-input:not(:placeholder-shown) ~ .floating-label {
  color: #ef4444;
}

.icon-slot {
  position: absolute;
  top: 20px;
  left: 18px;
  color: #9ca3af;
  transition: all 0.3s ease;
  z-index: 1;
}

.input-wrapper:focus-within .icon-slot {
  color: #3b82f6;
  transform: scale(1.1);
}

.input-wrapper.has-error .icon-slot {
  color: #ef4444;
}

.input-wrapper.has-icon .fancy-input {
  padding-left: 52px;
}

.input-wrapper.has-icon .floating-label {
  left: 52px;
}

.input-wrapper.has-icon .fancy-input:focus ~ .floating-label,
.input-wrapper.has-icon .fancy-input:not(:placeholder-shown) ~ .floating-label {
  left: 52px;
}

.error-message {
  color: #ef4444;
  font-size: 0.8rem;
  font-weight: 500;
  margin: 6px 18px 4px;
  padding: 0;
  text-align: left;
  animation: slideInError 0.3s ease-out;
}

@keyframes slideInError {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.input-wrapper:hover .floating-label {
  color: #4b5563;
}

.input-wrapper:hover .icon-slot {
  color: #6b7280;
}

.input-wrapper:focus-within .floating-label {
  text-shadow: 0 0 8px rgba(59, 130, 246, 0.3);
}

@media (max-width: 640px) {
  .fancy-input {
    padding: 22px 16px 8px 16px;
    font-size: 16px;
  }

  .input-wrapper.has-icon .fancy-input {
    padding-left: 48px;
  }

  .floating-label {
    left: 16px;
  }

  .input-wrapper.has-icon .floating-label {
    left: 48px;
  }

  .icon-slot {
    left: 16px;
  }
}
/*  *//*  *//*  *//*  *//*  *//*  *//*  *//*  *//*  *//*  *//*  */
.size-sm .fancy-input {
  font-size: 0.8rem;
  padding: 18px 14px 6px 14px;
}
.size-sm .floating-label {
  font-size: 0.8rem;
}
.size-sm .fancy-input:focus ~ .floating-label,
.size-sm .fancy-input:not(:placeholder-shown) ~ .floating-label {
  top: 6px;
  font-size: 0.7rem;
}
.size-sm .icon-slot {
  top: 16px;
  transform: scale(0.9);
}

.size-md .fancy-input {
  font-size: 1rem;
  padding: 24px 18px 10px 18px;
}
.size-md .floating-label {
  font-size: 1rem;
}
.size-md .fancy-input:focus ~ .floating-label,
.size-md .fancy-input:not(:placeholder-shown) ~ .floating-label {
  top: 8px;
  font-size: 0.75rem;
}
.size-md .icon-slot {
  top: 20px;
}
.size-lg .fancy-input {
  font-size: 1.1rem;
  padding: 28px 20px 12px 20px;
}
.size-lg .floating-label {
  font-size: 1.1rem;
}
.size-lg .fancy-input:focus ~ .floating-label,
.size-lg .fancy-input:not(:placeholder-shown) ~ .floating-label {
  top: 10px;
  font-size: 0.8rem;
}
.size-lg .icon-slot {
  top: 22px;
  transform: scale(1.1);
}
</style>
