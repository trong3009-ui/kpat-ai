<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array, default: () => [] }, // ['A', 'B'] hoặc [{ value, label }]
  label: { type: String, default: '' },
  allLabel: { type: String, default: 'Tất cả' },
})
const emit = defineEmits(['update:modelValue'])

const open = ref(false)
const root = ref(null)

const norm = (o) => (typeof o === 'object' ? o : { value: o, label: String(o) })

const current = () => {
  const found = props.options.map(norm).find((o) => o.value === props.modelValue)
  return found ? found.label : ''
}

function choose(value) {
  emit('update:modelValue', value)
  open.value = false
}

const onDocClick = (e) => {
  if (root.value && !root.value.contains(e.target)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<template>
  <div ref="root" class="combo" :class="{ active: !!modelValue, open }" @keydown.esc="open = false">
    <button
      type="button"
      class="combo-btn"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span>{{ label ? label + ': ' : '' }}{{ current() || allLabel }}</span>
      <svg class="arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>

    <ul v-if="open" class="combo-list" role="listbox">
      <li :class="{ sel: !modelValue }" role="option" @click="choose('')">{{ allLabel }}</li>
      <li
        v-for="o in options.map(norm)"
        :key="o.value"
        :class="{ sel: o.value === modelValue }"
        role="option"
        :aria-selected="o.value === modelValue"
        @click="choose(o.value)"
      >
        {{ o.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.combo { position: relative; display: inline-block; }
.combo-btn {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 12px; font: inherit; font-size: 13px; white-space: nowrap;
  border: 1px solid #e5dddd; border-radius: 20px; background: #fffaf8; cursor: pointer;
}
.combo.active .combo-btn { border-color: #bd1234; color: #bd1234; font-weight: 600; }
.arrow { transition: transform 0.15s; }
.combo.open .arrow { transform: rotate(180deg); }
.combo-list {
  position: absolute; top: calc(100% + 6px); left: 0; z-index: 40;
  min-width: 100%; max-height: 260px; overflow-y: auto;
  margin: 0; padding: 4px; list-style: none;
  background: #fff; border: 1px solid #e5e5e5; border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
.combo-list li { padding: 8px 12px; font-size: 13px; white-space: nowrap; border-radius: 6px; cursor: pointer; }
.combo-list li:hover { background: #f6efe4; }
.combo-list li.sel { color: #bd1234; font-weight: 600; }
</style>