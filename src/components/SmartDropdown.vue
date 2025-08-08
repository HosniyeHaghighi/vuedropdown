<template>
  <div :class="dropdownClasses" ref="dropdown" :id="dropdownId">
    <button
      ref="button"
      type="button"
      class="dropdown__button"
      :class="{ 'dropdown__button--open': isOpen }"
      @click="toggleDropdown"
      @keydown.prevent.enter="toggleDropdown"
      @keydown.prevent.space="toggleDropdown"
      :disabled="props.disabled"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      :aria-controls="dropdownId + '-menu'"
    >
      <span class="dropdown__text">{{ displayText }}</span>
      <svg
        class="dropdown__icon"
        :class="{ 'dropdown__icon--rotated': isOpen }"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M5 7.5L10 12.5L15 7.5"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <div
      :class="[menuClasses, 'custom-scrollbar']"
      :id="dropdownId + '-menu'"
      role="listbox"
      :aria-labelledby="dropdownId"
    >
      <div class="dropdown__search-panel">
        <FancyInput
          :modelValue="props.search"
          @update:modelValue="emit('update:search', $event)"
          label="Search..."
          type="text"
          :size="props.searchSize"
        >
          <template #icon>
            <svg v-if="!props.search" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg
              v-else
              @mousedown.prevent.stop="clearSearch"
              style="cursor: pointer;"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </template>
        </FancyInput>
      </div>
      <div
        v-for="(option, index) in props.options"
        :key="option.value || index"
        class="dropdown__item"
        :class="{
          'dropdown__item--selected': props.modelValue && props.modelValue.value === option.value,
        }"
        role="option"
        :aria-selected="props.modelValue && props.modelValue.value === option.value"
        @click="selectOption(option)"
        @keydown.enter="selectOption(option)"
        tabindex="0"
      >
        {{ option.label }}
      </div>
      <div v-if="props.options.length === 0 && !props.loading && props.search" class="dropdown__no-results">
        No result found for "{{ props.search }}"
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch } from 'vue'; 
import FancyInput from './FancyInput.vue';
import { onClickOutside, useMagicKeys } from '@vueuse/core';

const props = defineProps({
    modelValue: {
    type: [Object, null],
    default: null
  },
  options: {
    type: Array,
    required: true,
    default: () => [],
  },
  placeholder: {
    type: String,
    default: 'Select please...',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
    searchSize: {
    type: String,
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
    default: 'md'
  },
    loading: {
    type: Boolean,
    default: false
  },
    search: {
    type: String,
    default: ''
  },
})

const emit = defineEmits(['update:modelValue', 'update:search']);

const isOpen = ref(false)
const dropdownPosition = ref('bottom')
const dropdownId = `dropdown-${Math.random().toString(36).substr(2, 9)}`

//Search
const clearSearch = () => {
  emit('update:search', '');
};

//Template Ref
const dropdown = ref(null)
const button = ref(null)

//Computed
const displayText = computed(() => props.modelValue ? props.modelValue.label : props.placeholder);

const dropdownClasses = computed(() => ({
  dropdown: true,
  'dropdown--open': isOpen.value,
  'dropdown--disabled': props.disabled,
  [`dropdown--${dropdownPosition.value}`]: true,
}))

const menuClasses = computed(() => ({
  dropdown__menu: true,
  'dropdown__menu--open': isOpen.value,
  [`dropdown__menu--${dropdownPosition.value}`]: true,
}))

//VueUse
onClickOutside(dropdown, () => {
    isOpen.value = false;
});

const { escape } = useMagicKeys();

watch(escape, (isPressed) => {
  if (isPressed && isOpen.value) {
    isOpen.value = false;
    button.value?.focus();
  }
});

//Methods
const closeDropdown = () => {
  isOpen.value = false
}

const calculatePosition = async () => {
  await nextTick()

  const buttonElement = button.value
  if (!buttonElement) return

  const rect = buttonElement.getBoundingClientRect()
  const viewportHeight = window.innerHeight
  const dropdownHeight = 200
  const gap = 8

  const spaceBelow = viewportHeight - rect.bottom - gap
  const spaceAbove = rect.top - gap

  if (spaceBelow >= dropdownHeight) {
    dropdownPosition.value = 'bottom'
  } else if (spaceAbove >= dropdownHeight) {
    dropdownPosition.value = 'top'
  } else {
    dropdownPosition.value = spaceBelow > spaceAbove ? 'bottom' : 'top'
  }
}

const toggleDropdown = () => {
  if (props.disabled) return

  if (!isOpen.value) {
    calculatePosition()
    isOpen.value = true
  } else {
    isOpen.value = false;
  }
}

const selectOption = (option) => {
  emit('update:modelValue', option);
  closeDropdown()
}
</script>

<style scoped>
.dropdown {
  position: relative;
  display: inline-block;
  width: 250px;
  font-family: inherit;
  transform: translateX(0);
}

.dropdown--disabled {
  opacity: 0.6;
  pointer-events: none;
}

.dropdown__button {
  width: 100%;
  padding: 12px 16px;
  background: white;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: #333;
  transition: all 0.2s ease;
  position: relative;
  z-index: 1;
}

.dropdown__button:hover {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.dropdown__button:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
}

.dropdown__button--open {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.dropdown__text {
  flex: 1;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dropdown__icon {
  margin-left: 8px;
  transition: transform 0.2s ease;
  color: #666;
  flex-shrink: 0;
}

.dropdown__icon--rotated {
  transform: rotate(180deg);
}

.dropdown__menu {
  position: fixed;
  left: 0;
  right: 0;
  background: white;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.2s ease;
  max-height: 200px;
  overflow-y: auto;
}

.dropdown__menu--bottom {
  top: calc(100% + 8px);
  transform-origin: top center;
}

.dropdown__menu--top {
  bottom: calc(100% + 8px);
  transform-origin: bottom center;
}

.dropdown__menu--open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown--top .dropdown__menu--top {
  transform: translateY(10px);
}

.dropdown--top .dropdown__menu--top.dropdown__menu--open {
  transform: translateY(0);
}

.dropdown__item {
  padding: 12px 16px;
  cursor: pointer;
  color: #333;
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.15s ease;
  position: relative;
}

.dropdown__item:last-child {
  border-bottom: none;
}

.dropdown__item:hover {
  background: #f8f9ff;
  color: #667eea;
  padding-right: 20px;
}

.dropdown__item:focus {
  outline: none;
  background: #f8f9ff;
  color: #667eea;
}

.dropdown__item--selected {
  background: #667eea;
  color: white;
}

.dropdown__item--selected:hover {
  background: #5a6fd8;
  color: white;
  padding-right: 16px;
}

/* .dropdown__menu::-webkit-scrollbar {
  width: 2px;
}

.dropdown__menu::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 2px;
}

.dropdown__menu::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 2px;
}

.dropdown__menu::-webkit-scrollbar-thumb:hover {
  background: #aaa;
} */

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown__menu--bottom.dropdown__menu--open {
  animation: fadeInUp 0.2s ease;
}

.dropdown__menu--top.dropdown__menu--open {
  animation: fadeInDown 0.2s ease;
}

@media (max-width: 768px) {
  .dropdown {
    width: 100%;
    max-width: 300px;
  }
}

.dropdown__search-panel {
  padding: 4px 6px;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 1;
}
.dropdown__no-results {
  padding: 12px 16px;
  text-align: center;
  color: #999;
  font-style: italic;
}
</style>



