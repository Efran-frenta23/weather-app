<script lang="ts">
  import { fade, slide } from 'svelte/transition';
  import type { ForecastData } from '$lib/types/weather';

  export let forecast: ForecastData;

  function getWeatherEmoji(condition: string): string {
    const emojiMap: Record<string, string> = {
      Clear: '☀️',
      Cloudy: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Fog: '🌫️',
      Haze: '🌫️',
      Dusty: '🌪️',
      Smoky: '🔥'
    };
    return emojiMap[condition] || '🌤️';
  }
</script>

<div 
  class="glass-card rounded-3xl p-6 md:p-8 animate-slide-up"
  style="animation-delay: 0.1s"
  transition:fade={{ duration: 400, delay: 100 }}
>
  <h3 class="text-lg md:text-xl font-semibold text-white mb-6 flex items-center gap-2">
    <span>📅</span> 5-Day Forecast
  </h3>

  <div class="space-y-3">
    {#each forecast.forecast as day, i (day.date)}
      <div 
        class="forecast-row glass-subcard rounded-2xl p-4 flex items-center justify-between"
        transition:slide={{ duration: 300, delay: i * 50 }}
      >
        <!-- Day Name -->
        <div class="w-16 md:w-20">
          <p class="text-white font-medium text-sm md:text-base">{day.dayName}</p>
          <p class="text-white/50 text-xs">{day.date.slice(5)}</p>
        </div>

        <!-- Weather Icon & Condition -->
        <div class="flex items-center gap-3 flex-1 justify-center">
          <span class="text-2xl md:text-3xl">{getWeatherEmoji(day.condition)}</span>
          <span class="text-white/70 text-xs md:text-sm hidden sm:block capitalize w-20 text-center">
            {day.condition}
          </span>
        </div>

        <!-- Temperature Range -->
        <div class="flex items-center gap-3 md:gap-4">
          <!-- Precipitation Chance -->
          {#if day.pop > 0}
            <div class="flex items-center gap-1 text-blue-300 text-xs md:text-sm">
              <span>💧</span>
              <span>{day.pop}%</span>
            </div>
          {/if}
          
          <!-- Temps -->
          <div class="text-right min-w-[70px]">
            <span class="text-white font-semibold text-sm md:text-base">{day.tempMax}°</span>
            <span class="text-white/50 text-sm md:text-base ml-2">{day.tempMin}°</span>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .glass-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .glass-subcard {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: transform 0.2s ease, background 0.2s ease;
  }

  .glass-subcard:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateX(4px);
  }

  .forecast-row {
    animation: slideIn 0.3s ease-out backwards;
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
</style>
