<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import { Weather } from '$lib/stores/weather';
  import SearchBar from '$lib/components/SearchBar.svelte';
  import WeatherCard from '$lib/components/WeatherCard.svelte';
  import ForecastList from '$lib/components/ForecastList.svelte';
  import LoadingSkeleton from '$lib/components/LoadingSkeleton.svelte';
  import ErrorState from '$lib/components/ErrorState.svelte';
  import type { WeatherCondition } from '$lib/types/weather';

  let currentCondition: WeatherCondition | string = 'Clear';
  let isDay = true;
  let unsubscribe: (() => void) | null = null;

  onMount(() => {
    // Subscribe to weather updates
    unsubscribe = Weather.subscribe((state) => {
      if (state.current) {
        currentCondition = state.current.condition;
        isDay = state.current.isDay;
      }
    });

    return () => {
      unsubscribe?.();
    };
  });

  // Get dynamic gradient based on weather condition
  function getBackgroundGradient(): string {
    const gradients: Record<string, { day: string; night: string }> = {
      Clear: {
        day: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        night: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'
      },
      Cloudy: {
        day: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 50%, #4ca1af 100%)',
        night: 'linear-gradient(135deg, #232526 0%, #414345 50%, #2c3e50 100%)'
      },
      Rain: {
        day: 'linear-gradient(135deg, #4b6cb7 0%, #182848 50%, #3a4a5a 100%)',
        night: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)'
      },
      Drizzle: {
        day: 'linear-gradient(135deg, #667db6 0%, #0082c8 50%, #0082c8 100%)',
        night: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)'
      },
      Thunderstorm: {
        day: 'linear-gradient(135deg, #3a4a5a 0%, #1a1a2e 50%, #4a1a5a 100%)',
        night: 'linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #2d1b4e 100%)'
      },
      Snow: {
        day: 'linear-gradient(135deg, #e6e9f0 0%, #eef1f5 50%, #cfd9df 100%)',
        night: 'linear-gradient(135deg, #232526 0%, #414345 50%, #1a1a2e 100%)'
      },
      Mist: {
        day: 'linear-gradient(135deg, #606c88 0%, #3f4c6b 50%, #606c88 100%)',
        night: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)'
      },
      Fog: {
        day: 'linear-gradient(135deg, #606c88 0%, #3f4c6b 50%, #606c88 100%)',
        night: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)'
      },
      Haze: {
        day: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #ffd89b 100%)',
        night: 'linear-gradient(135deg, #2c3e50 0%, #4ca1af 50%, #2c3e50 100%)'
      },
      Dusty: {
        day: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 50%, #89f7fe 100%)',
        night: 'linear-gradient(135deg, #3e2b1d 0%, #5c4033 50%, #3e2b1d 100%)'
      },
      Smoky: {
        day: 'linear-gradient(135deg, #3e2b1d 0%, #5c4033 50%, #8b4513 100%)',
        night: 'linear-gradient(135deg, #1a0a00 0%, #2d1b00 50%, #1a0a00 100%)'
      },
      Squall: {
        day: 'linear-gradient(135deg, #4b6cb7 0%, #182848 50%, #4b6cb7 100%)',
        night: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #0f2027 100%)'
      },
      Tornado: {
        day: 'linear-gradient(135deg, #3a4a5a 0%, #2d3436 50%, #3a4a5a 100%)',
        night: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)'
      }
    };

    const gradient = gradients[currentCondition] || gradients.Clear;
    return isDay ? gradient.day : gradient.night;
  }

  $: backgroundStyle = getBackgroundGradient();

  function handleRetry() {
    Weather.clearError();
    Weather.loadByLocation();
  }
</script>

<svelte:head>
  <title>Weather App</title>
  <meta name="description" content="Modern weather app with AI assistant" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="app-container" style="background: {backgroundStyle}">
  <!-- Animated Background Particles -->
  <div class="bg-particles">
    <div class="particle" style="--x: 10%; --y: 20%; --size: 4px; --duration: 8s"></div>
    <div class="particle" style="--x: 20%; --y: 80%; --size: 6px; --duration: 12s"></div>
    <div class="particle" style="--x: 40%; --y: 40%; --size: 3px; --duration: 10s"></div>
    <div class="particle" style="--x: 60%; --y: 70%; --size: 5px; --duration: 15s"></div>
    <div class="particle" style="--x: 80%; --y: 30%; --size: 4px; --duration: 9s"></div>
    <div class="particle" style="--x: 90%; --y: 60%; --size: 3px; --duration: 11s"></div>
  </div>

  <!-- Main Content -->
  <main class="main-content">
    <!-- Header -->
    <header class="header" transition:fade={{ duration: 400 }}>
      <div class="logo flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
          </svg>
        </div>
        <h1 class="text-2xl font-semibold text-white">Weather</h1>
      </div>
    </header>

    <!-- Search Bar -->
    <section class="search-section" transition:slide={{ duration: 400, axis: 'y' }}>
      <SearchBar />
    </section>

    <!-- Weather Content -->
    <section class="weather-section">
      {#if $Weather.loading && $Weather.searchQuery}
        <LoadingSkeleton />
      {:else if $Weather.error}
        <ErrorState 
          message={$Weather.error} 
          onRetry={() => {
            Weather.clearError();
            if ($Weather.searchQuery) Weather.search($Weather.searchQuery);
            else Weather.loadByLocation();
          }}
        />
      {:else if $Weather.current && $Weather.forecast}
        <div class="weather-grid">
          <WeatherCard weather={$Weather.current} />
          <ForecastList forecast={$Weather.forecast} />
        </div>
      {:else}
        <!-- Empty State -->
        <div
          class="empty-state glass-card rounded-3xl p-12 text-center"
          transition:fade={{ duration: 400 }}
        >
          <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center animate-float">
            <svg class="w-10 h-10 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
            </svg>
          </div>
          <h2 class="text-2xl md:text-3xl font-semibold text-white mb-3">
            Welcome to Weather App
          </h2>
          <p class="text-white/60 mb-8 max-w-md mx-auto text-sm md:text-base">
            Discover real-time weather conditions for any city worldwide.<br>
            Simple, beautiful, and always up-to-date.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onclick={() => Weather.loadByLocation()}
              class="location-btn bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Use My Location
            </button>
            
            <div class="text-white/40 text-sm flex items-center justify-center gap-2">
              <span>or</span>
              <span class="text-white/60">search for a city above</span>
            </div>
          </div>

          <!-- Features -->
          <div class="features-grid mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div class="feature-item text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm">
              <div class="text-2xl mb-2">🌡️</div>
              <h3 class="text-white text-sm font-medium mb-1">Current Weather</h3>
              <p class="text-white/40 text-xs">Real-time updates</p>
            </div>
            <div class="feature-item text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm">
              <div class="text-2xl mb-2">📅</div>
              <h3 class="text-white text-sm font-medium mb-1">5-Day Forecast</h3>
              <p class="text-white/40 text-xs">Plan ahead</p>
            </div>
            <div class="feature-item text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm">
              <div class="text-2xl mb-2">💨</div>
              <h3 class="text-white text-sm font-medium mb-1">Detailed Info</h3>
              <p class="text-white/40 text-xs">Wind, humidity & more</p>
            </div>
            <div class="feature-item text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm">
              <div class="text-2xl mb-2">🌍</div>
              <h3 class="text-white text-sm font-medium mb-1">Any City</h3>
              <p class="text-white/40 text-xs">Worldwide coverage</p>
            </div>
          </div>
        </div>
      {/if}
    </section>
  </main>

  <!-- Footer -->
  <footer class="footer" transition:fade={{ duration: 400 }}>
    <p class="text-white/40 text-sm">
      Weather data by OpenWeather
    </p>
  </footer>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: #0f0f0f;
    min-height: 100vh;
  }

  .app-container {
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
    transition: background 0.5s ease;
  }

  /* Animated Background Particles */
  .bg-particles {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .particle {
    position: absolute;
    left: var(--x);
    top: var(--y);
    width: var(--size);
    height: var(--size);
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    animation: float var(--duration) ease-in-out infinite;
    filter: blur(1px);
  }

  @keyframes float {
    0%, 100% {
      transform: translate(0, 0) scale(1);
      opacity: 0.3;
    }
    25% {
      transform: translate(20px, -30px) scale(1.2);
      opacity: 0.5;
    }
    50% {
      transform: translate(-15px, 20px) scale(0.8);
      opacity: 0.4;
    }
    75% {
      transform: translate(25px, 10px) scale(1.1);
      opacity: 0.3;
    }
  }

  .main-content {
    position: relative;
    z-index: 1;
    max-width: 1400px;
    margin: 0 auto;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .header {
    padding: 1rem 0;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .search-section {
    display: flex;
    justify-content: center;
  }

  .weather-section {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .weather-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
  }

  @media (min-width: 1024px) {
    .weather-grid {
      grid-template-columns: 1fr 1fr;
      align-items: start;
    }
  }

  .empty-state {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    max-width: 500px;
    margin: 0 auto;
  }

  .location-btn {
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }

  .location-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.15);
  }

  .footer {
    text-align: center;
    padding: 2rem 0;
  }

  /* Glass morphism utilities */
  .glass-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
</style>
