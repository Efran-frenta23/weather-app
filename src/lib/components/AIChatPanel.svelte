<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, slide, fly } from 'svelte/transition';
  import { Chat } from '$lib/stores/chat';
  import { Weather } from '$lib/stores/weather';
  import type { ChatMessage, WeatherContext } from '$lib/types/weather';

  let messageInput = '';
  let chatContainer: HTMLDivElement;
  let weatherContext: WeatherContext | null = null;
  let unsubscribeWeather: (() => void) | null = null;

  onMount(() => {
    // Subscribe to weather updates
    unsubscribeWeather = Weather.subscribe((state) => {
      if (state.current) {
        weatherContext = {
          location: `${state.current.location}, ${state.current.country}`,
          temperature: state.current.temperature,
          condition: state.current.condition,
          humidity: state.current.humidity,
          windSpeed: state.current.windSpeed,
          description: state.current.description,
          feelsLike: state.current.feelsLike,
          uvIndex: state.current.uvIndex,
          forecast: state.forecast?.forecast.slice(0, 3).map(f => ({
            dayName: f.dayName,
            condition: f.condition,
            tempMax: f.tempMax,
            tempMin: f.tempMin
          }))
        };
      }
    });

    return () => {
      unsubscribeWeather?.();
    };
  });

  // Auto-scroll to bottom when new message arrives
  $: if (chatContainer) {
    chatContainer.scrollTo({
      top: chatContainer.scrollHeight,
      behavior: 'smooth'
    });
  }

  function handleSend() {
    if (messageInput.trim()) {
      Chat.sendMessage(messageInput, weatherContext);
      messageInput = '';
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  function handleClose() {
    Chat.close();
  }

  // Quick action suggestions
  const quickActions = [
    "What should I wear today?",
    "Any outdoor activity recommendations?",
    "Do I need an umbrella?",
    "Tell me a fun fact"
  ];

  function handleQuickAction(action: string) {
    Chat.sendMessage(action, weatherContext);
  }
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && Chat.close()} />

{#if $Chat.isOpen}
  <!-- Backdrop -->
  <button
    class="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity w-full h-full border-none cursor-default"
    transition:fade={{ duration: 200 }}
    onclick={handleClose}
    aria-label="Close chat panel"
  ></button>

  <!-- Chat Panel -->
  <div
    class="fixed right-0 top-0 h-full w-full sm:w-[420px] glass-panel z-50 flex flex-col"
    transition:slide={{ duration: 300, axis: 'x' }}
    role="dialog"
    aria-label="AI Weather Assistant"
  >
    <!-- Header -->
    <div class="chat-header flex items-center justify-between p-4 md:p-6 border-b border-white/10">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
          </svg>
        </div>
        <div>
          <h2 class="text-white font-semibold text-lg">AI Weather Assistant</h2>
          <p class="text-white/50 text-xs">Powered by Qwen AI</p>
        </div>
      </div>
      
      <button
        onclick={handleClose}
        class="text-white/60 hover:text-white transition-colors p-2"
        aria-label="Close chat"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Messages Container -->
    <div 
      class="flex-1 overflow-y-auto p-4 md:p-6 space-y-4"
      bind:this={chatContainer}
    >
      {#if $Chat.messages.length === 0}
        <!-- Empty State -->
        <div class="text-center py-8">
          <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-500/20 flex items-center justify-center">
            <svg class="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
          </div>
          <h3 class="text-white font-medium mb-2">Chat with AI Assistant</h3>
          <p class="text-white/50 text-sm mb-6">Ask about weather, get recommendations, or just chat!</p>

          <!-- Quick Actions -->
          <div class="flex flex-wrap gap-2 justify-center">
            {#each quickActions as action}
              <button
                onclick={() => handleQuickAction(action)}
                class="quick-action text-white/80 text-xs px-3 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all"
              >
                {action}
              </button>
            {/each}
          </div>
        </div>
      {:else}
        <!-- Messages -->
        {#each $Chat.messages as message (message.id)}
          <div
            class="message flex {message.role === 'user' ? 'justify-end' : 'justify-start'}"
            transition:fly={{ duration: 200, y: 10 }}
          >
            <div
              class="max-w-[85%] rounded-2xl px-4 py-3"
              class:user-message={message.role === 'user'}
              class:assistant-message={message.role === 'assistant'}
            >
              <p class="text-sm md:text-base whitespace-pre-wrap">{message.content}</p>
              <p class="text-xs mt-2 opacity-60">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        {/each}
      {/if}

      <!-- Loading Indicator -->
      {#if $Chat.isLoading}
        <div class="flex justify-start">
          <div class="assistant-message rounded-2xl px-4 py-3">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-white/60 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
              <div class="w-2 h-2 bg-white/60 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
              <div class="w-2 h-2 bg-white/60 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
            </div>
          </div>
        </div>
      {/if}
    </div>

    <!-- Error Banner -->
    {#if $Chat.error}
      <div class="mx-4 md:mx-6 mb-2 p-3 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center justify-between">
        <p class="text-red-200 text-sm">{($Chat.error)}</p>
        <button onclick={() => Chat.clearError()} class="text-red-200 hover:text-white" aria-label="Dismiss error">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    {/if}

    <!-- Input Area -->
    <div class="p-4 md:p-6 border-t border-white/10">
      <div class="input-container glass-input rounded-2xl flex items-end gap-2 p-2">
        <textarea
          bind:value={messageInput}
          onkeydown={handleKeydown}
          placeholder="Ask about weather, outfits, activities..."
          rows="1"
          class="flex-1 bg-transparent text-white placeholder-white/40 outline-none resize-none text-sm md:text-base max-h-32 py-2 px-2"
          style="min-height: 40px"
        ></textarea>

        <button
          onclick={handleSend}
          disabled={!messageInput.trim() || $Chat.isLoading}
          class="send-btn bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:opacity-40 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all duration-200"
          aria-label="Send message"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .glass-panel {
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-left: 1px solid rgba(255, 255, 255, 0.1);
  }

  .quick-action {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: all 0.2s ease;
  }

  .quick-action:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }

  .user-message {
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.6) 0%, rgba(147, 51, 234, 0.6) 100%);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .assistant-message {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .glass-input {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .send-btn {
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
  }

  .send-btn:hover:not(:disabled) {
    box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
    transform: translateY(-2px);
  }
</style>
