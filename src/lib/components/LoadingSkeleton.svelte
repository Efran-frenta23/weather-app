<script lang="ts">
  import { fade } from 'svelte/transition';
</script>

<div class="space-y-4 md:space-y-6 w-full max-w-6xl mx-auto px-4">
  <!-- Main Weather Skeleton -->
  <div 
    class="glass-card rounded-3xl p-6 md:p-8"
    transition:fade={{ duration: 300 }}
  >
    <!-- Location Header -->
    <div class="text-center mb-6">
      <div class="skeleton h-7 w-48 mx-auto rounded-lg mb-2"></div>
      <div class="skeleton h-4 w-32 mx-auto rounded"></div>
    </div>

    <!-- Main Weather Display -->
    <div class="flex flex-col items-center mb-8">
      <div class="skeleton w-20 h-20 rounded-full mb-4 animate-pulse"></div>
      <div class="skeleton h-20 w-32 rounded-lg mb-2"></div>
      <div class="skeleton h-6 w-40 rounded mb-1"></div>
      <div class="skeleton h-4 w-24 rounded"></div>
    </div>

    <!-- Weather Details Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {#each Array(4) as _, i}
        <div class="glass-subcard rounded-2xl p-4 text-center">
          <div class="skeleton h-3 w-16 mx-auto mb-2 rounded"></div>
          <div class="skeleton h-6 w-12 mx-auto rounded"></div>
        </div>
      {/each}
    </div>

    <!-- Additional Info -->
    <div class="grid grid-cols-2 gap-3 md:gap-4 mt-3 md:mt-4">
      {#each Array(2) as _, i}
        <div class="glass-subcard rounded-2xl p-4 text-center">
          <div class="skeleton h-3 w-20 mx-auto mb-2 rounded"></div>
          <div class="skeleton h-5 w-24 mx-auto rounded"></div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Forecast Skeleton -->
  <div 
    class="glass-card rounded-3xl p-6 md:p-8"
    transition:fade={{ duration: 300, delay: 100 }}
  >
    <div class="skeleton h-6 w-40 mb-6 rounded-lg"></div>
    
    <div class="space-y-3">
      {#each Array(5) as _, i}
        <div class="glass-subcard rounded-2xl p-4 flex items-center justify-between">
          <div class="skeleton h-10 w-16 rounded"></div>
          <div class="skeleton h-10 w-24 rounded"></div>
          <div class="skeleton h-6 w-20 rounded"></div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .glass-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .glass-subcard {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .skeleton {
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.05) 25%,
      rgba(255, 255, 255, 0.15) 50%,
      rgba(255, 255, 255, 0.05) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  @keyframes shimmer {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }

  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
</style>
