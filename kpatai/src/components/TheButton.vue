<script setup>
defineProps({
  variant: { type: String, default: 'primary' }, // 'primary' | 'ghost' | 'outline'
  block: { type: Boolean, default: false },      // true: rộng 100%
  disabled: { type: Boolean, default: false },
  type: { type: String, default: 'button' },
})
</script>

<template>
  <button
    class="the-btn"
    :class="[`the-btn--${variant}`, { 'the-btn--block': block }]"
    :type="type"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.the-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  font: inherit;
  font-weight: 600;
  border: 1px solid transparent;
  border-radius: 7px;
  cursor: pointer;
  transition: opacity 0.15s, background 0.15s;
}
.the-btn--block { display: flex; width: 100%; }
.the-btn:disabled { opacity: 0.6; cursor: not-allowed; }

.the-btn--primary { background: #bd1234; color: #fff; }
.the-btn--primary:hover:not(:disabled) { background: #a30f2c; }

.the-btn--outline { background: #fff; color: #bd1234; border-color: #bd1234; }
.the-btn--outline:hover:not(:disabled) { background: #fdf0f2; }

.the-btn--ghost { background: transparent; color: #6f5b52; }
.the-btn--ghost:hover:not(:disabled) { background: #f6efe4; }
</style>