import { writable } from 'svelte/store';
import type { ChatMessage, ChatState, WeatherContext } from '$lib/types/weather';
import { getAIResponse } from '$lib/api/gemini';

function createChatStore() {
  const { subscribe, set, update } = writable<ChatState>({
    messages: [],
    isLoading: false,
    isOpen: false,
    error: null
  });

  return {
    subscribe,

    toggle: () => {
      update(state => ({ ...state, isOpen: !state.isOpen }));
    },

    open: () => {
      update(state => ({ ...state, isOpen: true }));
    },

    close: () => {
      update(state => ({ ...state, isOpen: false }));
    },

    sendMessage: async (content: string, weatherContext: WeatherContext | null) => {
      if (!content.trim()) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date()
      };

      update(state => ({
        ...state,
        messages: [...state.messages, userMessage],
        isLoading: true,
        error: null
      }));

      try {
        const messages = subscribe(state => state.messages)() || [];
        const response = await getAIResponse(
          [...messages, userMessage],
          weatherContext
        );

        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response,
          timestamp: new Date()
        };

        update(state => ({
          ...state,
          messages: [...state.messages, assistantMessage],
          isLoading: false
        }));
      } catch (error) {
        update(state => ({
          ...state,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Failed to get response'
        }));
      }
    },

    clearMessages: () => {
      update(state => ({ ...state, messages: [] }));
    },

    clearError: () => {
      update(state => ({ ...state, error: null }));
    },

    // Get a quick weather summary from AI
    getQuickSummary: async (weatherContext: WeatherContext) => {
      update(state => ({ ...state, isLoading: true, error: null }));

      try {
        const response = await getAIResponse(
          [{
            id: 'init',
            role: 'user',
            content: 'Give me a quick weather summary and recommendations for today.',
            timestamp: new Date()
          }],
          weatherContext
        );

        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response,
          timestamp: new Date()
        };

        update(state => ({
          ...state,
          messages: [assistantMessage],
          isLoading: false
        }));

        return response;
      } catch (error) {
        update(state => ({
          ...state,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Failed to get summary'
        }));
        return null;
      }
    }
  };
}

export const Chat = createChatStore();
