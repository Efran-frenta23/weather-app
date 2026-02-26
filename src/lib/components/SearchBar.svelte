<script lang="ts">
  import { fade, slide } from 'svelte/transition';
  import { Weather } from '$lib/stores/weather';

  let searchInput = '';
  let isFocused = false;

  $: Weather.setSearchQuery(searchInput);

  function handleSearch() {
    if (searchInput.trim()) {
      Weather.search(searchInput.trim());
      searchInput = '';
      isFocused = false;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      handleSearch();
    }
    if (event.key === 'Escape') {
      searchInput = '';
      isFocused = false;
      (event.target as HTMLInputElement).blur();
    }
  }

  function handleLocationClick() {
    Weather.loadByLocation();
  }
</script>

<div class="flex flex-col sm:flex-row gap-3 md:gap-4 w-full max-w-2xl mx-auto">
  <!-- Search Input -->
  <div 
    class="search-container glass-card rounded-2xl flex items-center gap-2 px-4 py-3 transition-all duration-300"
    class:focused={isFocused}
  >
    <svg class="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
    
    <input
      type="text"
      bind:value={searchInput}
      onkeydown={handleKeydown}
      onfocus={() => isFocused = true}
      onblur={() => isFocused = false}
      placeholder="Search city..."
      class="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-base md:text-lg"
    />

    {#if searchInput.trim()}
      <button
        onclick={() => searchInput = ''}
        class="text-white/40 hover:text-white/80 transition-colors p-1"
        aria-label="Clear search"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    {/if}

    <button
      onclick={handleSearch}
      disabled={!searchInput.trim()}
      class="search-btn bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed text-white px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200"
    >
      Search
    </button>
  </div>

  <!-- Location Button -->
  <button
    onclick={handleLocationClick}
    class="location-btn glass-card rounded-2xl px-4 py-3 flex items-center justify-center gap-2 text-white hover:bg-white/20 transition-all duration-200 min-w-[50px]"
    aria-label="Use my location"
    title="Use my location"
  >
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  </button>
</div>

<style>
  .glass-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .search-container {
    transition: all 0.3s ease;
  }

  .search-container.focused {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.3);
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
  }

  .search-btn {
    white-space: nowrap;
  }

  .location-btn, .chat-btn {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .location-btn:hover, .chat-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }
</style>
