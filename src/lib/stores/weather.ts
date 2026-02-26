import { writable } from 'svelte/store';
import type { WeatherData, ForecastData, WeatherState } from '$lib/types/weather';
import { getCurrentWeather, getForecast, getWeatherByCoords, createWeatherContext } from '$lib/api/openweather';

function createWeatherStore() {
  const { subscribe, set, update } = writable<WeatherState>({
    current: null,
    forecast: null,
    loading: false,
    error: null,
    searchQuery: '',
    isSearching: false
  });

  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  return {
    subscribe,
    
    setSearchQuery: (query: string) => {
      update(state => ({ ...state, searchQuery: query }));
    },

    search: (city: string) => {
      if (!city.trim()) return;
      
      update(state => ({ 
        ...state, 
        loading: true, 
        error: null,
        isSearching: true 
      }));

      Promise.all([
        getCurrentWeather(city),
        getForecast(city)
      ])
        .then(([current, forecast]) => {
          update(state => ({
            ...state,
            current,
            forecast,
            loading: false,
            error: null,
            isSearching: false
          }));
        })
        .catch((error) => {
          update(state => ({
            ...state,
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to fetch weather',
            isSearching: false
          }));
        });
    },

    debouncedSearch: (city: string, delay: number = 500) => {
      if (debounceTimer) clearTimeout(debounceTimer);
      
      if (!city.trim()) {
        update(state => ({ ...state, searchQuery: city }));
        return;
      }

      update(state => ({ ...state, searchQuery: city }));
      
      debounceTimer = setTimeout(() => {
        Weather.search(city);
      }, delay);
    },

    loadByLocation: () => {
      update(state => ({
        ...state,
        loading: true,
        error: null
      }));

      if (!navigator.geolocation) {
        update(state => ({
          ...state,
          loading: false,
          error: 'Geolocation is not supported by your browser. Please search for a city instead.'
        }));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const current = await getWeatherByCoords(
              position.coords.latitude,
              position.coords.longitude
            );
            const forecast = await getForecast(current.location);

            update(state => ({
              ...state,
              current,
              forecast,
              loading: false,
              error: null
            }));
          } catch (error) {
            update(state => ({
              ...state,
              loading: false,
              error: 'Could not fetch weather for your location. Please try searching for a city instead.'
            }));
          }
        },
        (error) => {
          let errorMsg = 'Unable to get your location. ';
          if (error.code === 1) {
            errorMsg += 'Permission denied. Please search for a city instead.';
          } else if (error.code === 2) {
            errorMsg += 'Position unavailable. Please try again later.';
          } else if (error.code === 3) {
            errorMsg += 'Request timed out. Please try again.';
          } else {
            errorMsg += 'Please search for a city instead.';
          }
          update(state => ({
            ...state,
            loading: false,
            error: errorMsg
          }));
        },
        { timeout: 10000, enableHighAccuracy: false }
      );
    },

    loadCity: async (city: string) => {
      update(state => ({ 
        ...state, 
        loading: true, 
        error: null 
      }));

      try {
        const [current, forecast] = await Promise.all([
          getCurrentWeather(city),
          getForecast(city)
        ]);
        
        update(state => ({
          ...state,
          current,
          forecast,
          loading: false,
          error: null
        }));
      } catch (error) {
        update(state => ({
          ...state,
          loading: false,
          error: error instanceof Error ? error.message : 'Failed to fetch weather'
        }));
      }
    },

    clearError: () => {
      update(state => ({ ...state, error: null }));
    },

    getContext: () => {
      let context = null;
      subscribe(state => {
        if (state.current) {
          context = createWeatherContext(state.current, state.forecast || undefined);
        }
      })();
      return context;
    }
  };
}

export const Weather = createWeatherStore();
