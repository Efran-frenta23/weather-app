import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY || '';
const QWEN_MODEL = process.env.QWEN_MODEL || 'qwen3.5-plus';
// Singapore region - OpenAI compatible endpoint
const QWEN_API_URL = 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions';

export const POST: RequestHandler = async ({ request }) => {
  try {
    const { messages, systemPrompt } = await request.json();

    if (!DASHSCOPE_API_KEY) {
      return json({ error: 'Qwen API key not configured' }, { status: 500 });
    }

    // Format messages for Qwen API (OpenAI compatible)
    const formattedMessages = [
      { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content
      }))
    ];

    const response = await fetch(QWEN_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DASHSCOPE_API_KEY}`
      },
      body: JSON.stringify({
        model: QWEN_MODEL,
        messages: formattedMessages,
        temperature: 0.7,
        max_tokens: 500,
        top_p: 0.95
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Qwen API error:', errorData);

      if (response.status === 401) {
        return json({ error: 'Invalid API key. Please check your DashScope API key.' }, { status: 401 });
      }
      if (response.status === 429) {
        return json({ error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
      }
      if (errorData.code === 'AccessDenied.Unpurchased') {
        return json({ 
          error: `Model '${QWEN_MODEL}' not activated. Please activate it at https://modelstudio.console.alibabacloud.com/ap-southeast-1/` 
        }, { status: 403 });
      }
      return json({ error: errorData.message || errorData.code || 'Failed to get AI response' }, { status: 500 });
    }

    const data = await response.json();

    // Extract the response text from Qwen's OpenAI-compatible format
    const aiResponse = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

    return json({ response: aiResponse });
  } catch (error) {
    console.error('AI endpoint error:', error);
    return json({
      error: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 });
  }
};
