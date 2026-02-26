# 🌦️ Weather App

A modern, premium Single Page Application (SPA) Weather App built with **SvelteKit**, **Bun**, and **Google Gemini AI**. Features glassmorphism design, dynamic weather-based backgrounds, and an intelligent AI chat assistant.

![Weather App](https://img.shields.io/badge/SvelteKit-5.0+-ff3e00?style=for-the-badge&logo=svelte&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-1.0+-fbf0df?style=for-the-badge&logo=bun&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0+-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## ✨ Features

### Weather Information
- **Current Weather**: Temperature, condition, wind speed, humidity, visibility, pressure, UV index, dew point
- **5-Day Forecast**: Daily weather predictions with high/low temperatures
- **Auto-detect Location**: Use browser geolocation API
- **City Search**: Debounced search for any city worldwide

### AI Assistant (Google Gemini)
- Natural language weather explanations
- Personalized activity recommendations
- Outfit suggestions based on conditions
- Health & travel tips (UV warnings, hydration reminders)
- Contextual Q&A about weather

### UI/UX Design (2026 Trends)
- **Glassmorphism**: Blur effects, transparency, soft borders
- **Dynamic Gradients**: Background changes based on weather condition & time
- **Smooth Animations**: Svelte transitions for all interactions
- **Loading Skeletons**: Elegant loading states
- **Error Handling**: Graceful fallbacks for all error states
- **Fully Responsive**: Mobile-first design

---

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0 or higher)
- [OpenWeather API Key](https://openweathermap.org/api)
- [Google Gemini API Key](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Configure environment variables**
   
   Copy the example environment file and add your API keys:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your API keys:
   ```env
   # OpenWeather API Key
   OPENWEATHER_API_KEY=your_openweathermap_api_key_here

   # Google Gemini API Key
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start development server**
   ```bash
   bun run dev
   ```

5. **Open in browser**
   
   Navigate to `http://localhost:5173`

---

## 📁 Project Structure

```
weather-app/
├── src/
│   ├── lib/
│   │   ├── api/
│   │   │   ├── openweather.ts    # OpenWeather API service
│   │   │   └── gemini.ts         # Google Gemini AI service
│   │   ├── components/
│   │   │   ├── WeatherCard.svelte
│   │   │   ├── ForecastList.svelte
│   │   │   ├── SearchBar.svelte
│   │   │   ├── LoadingSkeleton.svelte
│   │   │   ├── ErrorState.svelte
│   │   │   └── AIChatPanel.svelte
│   │   ├── stores/
│   │   │   ├── weather.ts        # Weather state management
│   │   │   ├── chat.ts           # Chat state management
│   │   │   └── theme.ts          # Theme state management
│   │   └── types/
│   │       └── weather.ts        # TypeScript interfaces
│   ├── routes/
│   │   ├── api/
│   │   │   └── ai/
│   │   │       └── +server.ts    # AI proxy endpoint
│   │   ├── +page.svelte          # Main page
│   │   ├── +page.ts              # Page load function
│   │   └── +layout.svelte        # Root layout
│   ├── app.css                   # Global styles
│   ├── app.html                  # HTML template
│   └── hooks.server.ts           # Server hooks
├── static/
│   └── favicon.svg
├── .env                          # Environment variables
├── .env.example                  # Example environment file
├── package.json
├── svelte.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🎨 Dynamic Backgrounds

The app features weather-responsive gradient backgrounds:

| Condition | Day Gradient | Night Gradient |
|-----------|--------------|----------------|
| Clear | Warm purple/pink | Dark purple |
| Cloudy | Cool gray/blue | Dark slate |
| Rain | Deep blue | Dark blue/teal |
| Thunderstorm | Dark purple | Black/purple |
| Snow | Light gray/white | Dark gray |
| Fog/Mist | Gray/blue | Dark blue |

---

## 🤖 AI Chat Features

### Quick Actions
- "What should I wear today?"
- "Any outdoor activity recommendations?"
- "Do I need an umbrella?"
- "Is it good for running?"

### AI Capabilities
- Explains weather in natural, friendly language
- Suggests activities based on conditions
- Provides outfit recommendations
- Offers health tips (hydration, UV protection)
- Answers contextual weather questions

---

## 🛠️ Build & Deploy

### Production Build
```bash
bun run build
```

### Preview Production Build
```bash
bun run preview
```

### Type Check
```bash
bun run check
```

---

## 🔐 Security Notes

- **API Keys**: Never commit `.env` file to version control
- **Server-side AI**: Gemini API calls are proxied through server endpoint
- **Client Safety**: API keys are never exposed to the client

---

## 📦 Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build |
| `bun run check` | Type check the project |

---

## 🎯 Key Technologies

- **Framework**: SvelteKit 5
- **Runtime**: Bun
- **Styling**: TailwindCSS + Custom CSS
- **Icons**: Custom SVG icons
- **Fonts**: Inter (Google Fonts)
- **Weather API**: OpenWeather
- **AI**: Google Gemini 1.5 Flash

---

## 📝 License

MIT License - feel free to use this project for learning or production.

---

## 🙏 Credits

- Weather data provided by [OpenWeather](https://openweathermap.org/)
- AI powered by [Google Gemini](https://ai.google.dev/)
- Design inspired by Apple's minimalism and 2026 UI trends

---

Built with ❤️ using SvelteKit + Bun
