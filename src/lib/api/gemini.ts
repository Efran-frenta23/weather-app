import type { ChatMessage, WeatherContext } from '$lib/types/weather';

const WEATHER_SYSTEM_PROMPT = `You are a smart, friendly weather assistant. Your role is to:

1. Explain current weather conditions in natural, conversational language
2. Suggest activities based on the weather (outdoor/indoor)
3. Provide practical recommendations:
   - What to wear (outfit suggestions)
   - Travel tips (umbrella, sunscreen, etc.)
   - Health advice (hydration, UV protection, etc.)
4. Answer weather-related questions contextually

Keep responses concise (2-4 sentences), warm, and helpful. Use emojis sparingly to add personality.
Always consider the user's safety and comfort in your recommendations.`;

const GENERAL_SYSTEM_PROMPT = `You are a friendly, helpful AI assistant. You're knowledgeable about weather but can also chat about general topics.

Keep responses concise (2-4 sentences), warm, and conversational. Use emojis sparingly.
If asked about weather without specific data, politely explain you'd need location info for accurate weather details.`;

export async function getAIResponse(
  messages: ChatMessage[],
  weatherContext: WeatherContext | null
): Promise<string> {
  const systemPrompt = weatherContext ? WEATHER_SYSTEM_PROMPT : GENERAL_SYSTEM_PROMPT;

  let formattedMessages = messages.map(msg => ({
    role: msg.role,
    content: msg.content
  }));

  // Add weather context to the first user message if available
  if (weatherContext && formattedMessages.length > 0) {
    const contextMessage = `
Current weather context:
- Location: ${weatherContext.location}
- Temperature: ${weatherContext.temperature}°C (feels like ${weatherContext.feelsLike}°C)
- Condition: ${weatherContext.condition} - ${weatherContext.description}
- Humidity: ${weatherContext.humidity}%
- Wind Speed: ${weatherContext.windSpeed} km/h
${weatherContext.uvIndex ? `- UV Index: ${weatherContext.uvIndex}` : ''}
${weatherContext.forecast ? `- Next 3 days: ${weatherContext.forecast.map(f => `${f.dayName}: ${f.condition} (${f.tempMin}°C - ${f.tempMax}°C)`).join(', ')}` : ''}
`;

    const firstUserMsg = formattedMessages.find(m => m.role === 'user');
    if (firstUserMsg && !firstUserMsg.content.includes('Current weather context')) {
      formattedMessages = formattedMessages.map((msg, idx) => {
        if (idx === 0 && msg.role === 'user') {
          return { ...msg, content: contextMessage + '\n\n' + msg.content };
        }
        return msg;
      });
    }
  }

  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messages: formattedMessages,
      systemPrompt
    })
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Failed to get AI response' }));
    throw new Error(error.error || 'Failed to connect to AI service');
  }

  const data = await response.json();
  return data.response;
}
