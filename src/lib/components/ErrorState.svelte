<script lang="ts">
  import { fade, slide } from 'svelte/transition';

  let { 
    message = 'Something went wrong',
    onRetry = undefined as (() => void) | undefined,
    showRetry = true
  }: { 
    message?: string;
    onRetry?: () => void;
    showRetry?: boolean;
  } = $props();
</script>

<div 
  class="error-container glass-card rounded-3xl p-8 md:p-12 text-center animate-slide-up"
  transition:fade={{ duration: 400 }}
>
  <!-- Error Icon -->
  <div class="error-icon mb-6">
    <svg class="w-16 h-16 mx-auto text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
    </svg>
  </div>

  <!-- Error Message -->
  <h3 class="text-xl md:text-2xl font-semibold text-white mb-3">
    Oops! Something went wrong
  </h3>
  
  <p class="text-white/70 text-sm md:text-base mb-6 max-w-md mx-auto">
    {message}
  </p>

  <!-- Retry Button -->
  {#if showRetry}
    <button
      onclick={onRetry}
      class="retry-btn bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 mx-auto"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
      </svg>
      Try Again
    </button>
  {/if}
</div>

<style>
  .glass-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .error-icon {
    animation: shake 0.5s ease-in-out;
  }

  @keyframes shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-5px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(5px);
    }
  }

  .retry-btn {
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }

  .retry-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(255, 255, 255, 0.1);
  }
</style>
