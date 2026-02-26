import type { WeatherData, ForecastData, WeatherContext } from '$lib/types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Map OpenWeather condition codes to readable conditions
function mapCondition(main: string): string {
  const conditionMap: Record<string, string> = {
    Clear: 'Clear',
    Clouds: 'Cloudy',
    Rain: 'Rain',
    Drizzle: 'Drizzle',
    Thunderstorm: 'Thunderstorm',
    Snow: 'Snow',
    Mist: 'Mist',
    Fog: 'Fog',
    Haze: 'Haze',
    Dust: 'Dusty',
    Smoke: 'Smoky',
    Squall: 'Squall',
    Tornado: 'Tornado'
  };
  return conditionMap[main] || main;
}

// Get day name from timestamp
function getDayName(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', { weekday: 'short' });
}

// Format date for forecast
function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
}

export async function getCurrentWeather(city: string): Promise<WeatherData> {
  const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.');
    }
    if (response.status === 401) {
      throw new Error('Invalid API key. Please check your configuration.');
    }
    if (response.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.');
    }
    throw new Error('Failed to fetch weather data. Please try again later.');
  }

  const data = await response.json();

  return {
    location: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: mapCondition(data.weather[0].main),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
    visibility: Math.round(data.visibility / 1000), // Convert to km
    pressure: data.main.pressure,
    uvIndex: undefined, // UV index requires separate API call
    dewPoint: Math.round(data.main.temp - ((100 - data.main.humidity) / 5)),
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    isDay: data.weather[0].icon.includes('d')
  };
}

export async function getForecast(city: string): Promise<ForecastData> {
  const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.');
    }
    throw new Error('Failed to fetch forecast data. Please try again later.');
  }

  const data = await response.json();

  // Group forecast by day and get one reading per day (noon)
  const dailyForecasts: Record<string, any> = {};
  
  data.list.forEach((item: any) => {
    const date = item.dt_txt.split(' ')[0];
    const hour = parseInt(item.dt_txt.split(' ')[1].split(':')[0]);
    
    // Prefer noon reading, or first available
    if (!dailyForecasts[date] || hour === 12) {
      dailyForecasts[date] = item;
    }
  });

  const forecast = Object.values(dailyForecasts).slice(0, 5).map((item: any) => ({
    date: item.dt_txt.split(' ')[0],
    dayName: getDayName(item.dt),
    tempMax: Math.round(item.main.temp_max),
    tempMin: Math.round(item.main.temp_min),
    condition: mapCondition(item.weather[0].main),
    description: item.weather[0].description,
    icon: item.weather[0].icon,
    humidity: item.main.humidity,
    windSpeed: Math.round(item.wind.speed * 3.6),
    pop: Math.round((item.pop || 0) * 100)
  }));

  return {
    location: data.city.name,
    forecast
  };
}

export async function getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error('Failed to fetch weather for your location.');
  }

  const data = await response.json();

  return {
    location: data.name || 'Your Location',
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: mapCondition(data.weather[0].main),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
    visibility: Math.round(data.visibility / 1000),
    pressure: data.main.pressure,
    uvIndex: undefined,
    dewPoint: Math.round(data.main.temp - ((100 - data.main.humidity) / 5)),
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    isDay: data.weather[0].icon.includes('d')
  };
}

export function createWeatherContext(weather: WeatherData, forecast?: ForecastData): WeatherContext {
  return {
    location: `${weather.location}, ${weather.country}`,
    temperature: weather.temperature,
    feelsLike: weather.feelsLike,
    condition: weather.condition,
    description: weather.description,
    humidity: weather.humidity,
    windSpeed: weather.windSpeed,
    uvIndex: weather.uvIndex,
    forecast: forecast?.forecast.slice(0, 3).map(f => ({
      dayName: f.dayName,
      condition: f.condition,
      tempMax: f.tempMax,
      tempMin: f.tempMin
    }))
  };
}
