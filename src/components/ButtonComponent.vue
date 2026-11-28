<script setup lang="ts">
import { computed } from 'vue';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  type: 'button',
  fullWidth: false,
});

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-bg border border-accent hover:brightness-110 shadow-md shadow-accent/20',
  secondary:
    'bg-surface-high text-text border border-text-muted/30 hover:border-accent/60 hover:text-accent',
  danger:
    'bg-error/15 text-error border border-error/50 hover:bg-error hover:text-text',
  success:
    'bg-valid text-bg border border-valid hover:brightness-110',
  ghost:
    'bg-transparent text-text-muted border border-transparent hover:text-text hover:bg-superficie-high/60',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs tracking-wide rounded-md',
  md: 'px-5 py-2.5 text-sm tracking-wider rounded-lg',
  lg: 'px-7 py-3.5 text-base tracking-widest rounded-xl',
};

const buttonClasses = computed(() => [
  'inline-flex items-center justify-center gap-2 font-display font-semibold uppercase transition-all duration-200 cursor-pointer select-none',
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/70',
  'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none',
  variantClasses[props.variant],
  sizeClasses[props.size],
  props.fullWidth ? 'w-full' : '',
]);
</script>

<template>
  <button :type="type" :disabled="disabled" :class="buttonClasses">
    <slot />
  </button>
</template>
