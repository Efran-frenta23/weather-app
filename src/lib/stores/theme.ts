import { writable } from 'svelte/store';

function createThemeStore() {
  const { subscribe, set, update } = writable({
    isDark: false
  });

  return {
    subscribe,
    toggle: () => update(state => ({ ...state, isDark: !state.isDark })),
    setDark: (isDark: boolean) => set({ isDark })
  };
}

export const Theme = createThemeStore();
