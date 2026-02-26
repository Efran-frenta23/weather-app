<script lang="ts">
  import { fade, slide, scale } from 'svelte/transition';
  import type { WeatherData } from '$lib/types/weather';

  export let weather: WeatherData;

  function formatTime(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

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
      Smoky: '🔥',
      Squall: '💨',
      Tornado: '🌪️'
    };
    return emojiMap[condition] || '🌤️';
  }
</script>

<div 
  class="glass-card rounded-3xl p-6 md:p-8 animate-slide-up"
  transition:fade={{ duration: 400 }}
>
  <!-- Location & Time -->
  <div class="text-center mb-6">
    <h2 class="text-2xl md:text-3xl font-semibold text-white mb-1">
      {weather.location}
    </h2>
    <p class="text-white/70 text-sm">
      {weather.country} • {new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
      })}
    </p>
  </div>

  <!-- Main Weather Display -->
  <div class="flex flex-col items-center mb-8">
    <div class="text-7xl md:text-8xl mb-4 animate-float">
      {getWeatherEmoji(weather.condition)}
    </div>
    <div class="text-center">
      <p class="text-7xl md:text-8xl font-light text-white tracking-tighter">
        {weather.temperature}°
      </p>
      <p class="text-xl md:text-2xl text-white/90 capitalize mt-2">
        {weather.description}
      </p>
      <p class="text-white/60 text-sm mt-1">
        Feels like {weather.feelsLike}°
      </p>
    </div>
  </div>

  <!-- Weather Details Grid -->
  <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
    <!-- Humidity -->
    <div class="glass-subcard rounded-2xl p-4 text-center">
      <p class="text-white/60 text-xs uppercase tracking-wider mb-1">Humidity</p>
      <p class="text-xl md:text-2xl font-semibold text-white">{weather.humidity}%</p>
    </div>

    <!-- Wind -->
    <div class="glass-subcard rounded-2xl p-4 text-center">
      <p class="text-white/60 text-xs uppercase tracking-wider mb-1">Wind</p>
      <p class="text-xl md:text-2xl font-semibold text-white">{weather.windSpeed} <span class="text-sm">km/h</span></p>
    </div>

    <!-- Visibility -->
    <div class="glass-subcard rounded-2xl p-4 text-center">
      <p class="text-white/60 text-xs uppercase tracking-wider mb-1">Visibility</p>
      <p class="text-xl md:text-2xl font-semibold text-white">{weather.visibility} <span class="text-sm">km</span></p>
    </div>

    <!-- Pressure -->
    <div class="glass-subcard rounded-2xl p-4 text-center">
      <p class="text-white/60 text-xs uppercase tracking-wider mb-1">Pressure</p>
      <p class="text-xl md:text-2xl font-semibold text-white">{weather.pressure} <span class="text-sm">hPa</span></p>
    </div>
  </div>

  <!-- Additional Info Row -->
  <div class="grid grid-cols-2 gap-3 md:gap-4 mt-3 md:mt-4">
    <!-- Dew Point -->
    <div class="glass-subcard rounded-2xl p-4 text-center">
      <p class="text-white/60 text-xs uppercase tracking-wider mb-1">Dew Point</p>
      <p class="text-lg md:text-xl font-semibold text-white">{weather.dewPoint}°</p>
    </div>

    <!-- Sunrise/Sunset -->
    <div class="glass-subcard rounded-2xl p-4 text-center">
      <p class="text-white/60 text-xs uppercase tracking-wider mb-1">Sunrise / Sunset</p>
      <p class="text-lg md:text-xl font-semibold text-white">
        {formatTime(weather.sunrise)} / {formatTime(weather.sunset)}
      </p>
    </div>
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
    transform: translateY(-2px);
  }
</style>
