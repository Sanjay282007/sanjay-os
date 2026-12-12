import { create } from 'zustand';
import { windowDefaults } from '../utils/windowRegistry';

export const useDesktop = create((set) => ({
  windows: [],
  maxZIndex: 100,

  openWindow: (app) => {
    set((state) => {
      const existing = state.windows.find((w) => w.app === app && w.isOpen);
      if (existing) {
        const maxZ = Math.max(...state.windows.map((w) => w.zIndex), state.maxZIndex);
        return {
          windows: state.windows.map((w) =>
            w.id === existing.id ? { ...w, isMinimized: false, zIndex: maxZ + 1 } : w
          ),
          maxZIndex: maxZ + 1,
        };
      }

      const defaults = windowDefaults[app];
      if (!defaults) return state;

      const newWindow = {
        id: `${app}-${Date.now()}`,
        app,
        title: defaults.title,
        isOpen: true,
        isMinimized: false,
        position: defaults.position,
        size: defaults.size,
        zIndex: state.maxZIndex + 1,
      };

      return {
        windows: [...state.windows, newWindow],
        maxZIndex: state.maxZIndex + 1,
      };
    });
  },

  closeWindow: (id) => {
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
    }));
  },

  minimizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: !w.isMinimized } : w
      ),
    }));
  },

  maximizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id
          ? {
              ...w,
              position: { x: 0, y: 60 },
              size: { width: window.innerWidth, height: window.innerHeight - 120 },
            }
          : w
      ),
    }));
  },

  updateWindowPosition: (id, position) => {
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, position } : w)),
    }));
  },

  updateWindowSize: (id, size) => {
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, size } : w)),
    }));
  },

  focusWindow: (id) => {
    if (!id) return;
    set((state) => {
      const maxZ = Math.max(...state.windows.map((w) => w.zIndex), state.maxZIndex);
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, zIndex: maxZ + 1, isMinimized: false } : w
        ),
        maxZIndex: maxZ + 1,
      };
    });
  },

  clearAllWindows: () => {
    set({ windows: [] });
  },
}));
