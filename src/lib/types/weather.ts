export interface WeatherData {
  location: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  uvIndex?: number;
  dewPoint?: number;
  sunrise: number;
  sunset: number;
  isDay: boolean;
}

export interface ForecastDay {
  date: string;
  dayName: string;
  tempMax: number;
  tempMin: number;
  condition: string;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pop: number; // Probability of precipitation
}

export interface ForecastData {
  location: string;
  forecast: ForecastDay[];
}

export interface WeatherState {
  current: WeatherData | null;
  forecast: ForecastData | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  isSearching: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  isOpen: boolean;
  error: string | null;
}

export interface WeatherContext {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  description: string;
  feelsLike: number;
  uvIndex?: number;
  forecast?: Array<{
    dayName: string;
    condition: string;
    tempMax: number;
    tempMin: number;
  }>;
}

export type WeatherCondition = 
  | 'Clear' 
  | 'Clouds' 
  | 'Rain' 
  | 'Drizzle' 
  | 'Thunderstorm' 
  | 'Snow' 
  | 'Mist' 
  | 'Fog' 
  | 'Haze' 
  | 'Dust' 
  | 'Smoke';

export type ThemeGradient = {
  day: string;
  night: string;
};
