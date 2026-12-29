<script setup>
import { Search } from 'lucide-vue-next'

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Tìm kiếm...' },
  label: { type: String, default: 'Tìm kiếm' },
})
const emit = defineEmits(['update:modelValue', 'submit', 'focus', 'blur'])
</script>

<template>
  <form class="the-input" role="search" @submit.prevent="emit('submit')">
    <input
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-label="label"
      autocomplete="off"
      @input="emit('update:modelValue', $event.target.value)"
      @focus="emit('focus')"
      @blur="emit('blur')"
    />
    <button class="search-button" type="submit" :aria-label="label">
      <Search :size="19" />
    </button>
  </form>
</template>

<style scoped>
@import '../../css//components/base/theInput.css';
</style>