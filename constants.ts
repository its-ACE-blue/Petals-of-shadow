
import { ThemeId, SlideTheme } from './types';

export const THEMES: Record<ThemeId, SlideTheme> = {
  [ThemeId.NEBULA]: {
    id: ThemeId.NEBULA,
    name: 'Nebula Deep',
    description: 'Vibrant galactic purples and deep obsidian. Energetic and futuristic.',
    colors: {
      primary: '#6d28d9', // Violet 700
      secondary: '#4c1d95', // Violet 900
      accent: '#d946ef', // Fuchsia 500
      background: '#020617', // Slate 950
      text: '#e2e8f0', // Slate 200
      heading: '#ffffff',
      overlay: 'rgba(109, 40, 217, 0.1)',
    },
    fonts: {
      heading: 'font-extrabold tracking-tight uppercase',
      body: 'font-medium leading-relaxed',
    },
  },
  [ThemeId.MIDNIGHT]: {
    id: ThemeId.MIDNIGHT,
    name: 'Midnight Bloom',
    description: 'Sophisticated charcoal with lavender and silver accents. Academic elegance.',
    colors: {
      primary: '#5b21b6', // Violet 800
      secondary: '#1e1b4b', // Indigo 950
      accent: '#818cf8', // Indigo 400
      background: '#09090b', // Zinc 950
      text: '#a1a1aa', // Zinc 400
      heading: '#f4f4f5', // Zinc 100
      overlay: 'rgba(30, 27, 75, 0.4)',
    },
    fonts: {
      heading: 'font-serif font-bold',
      body: 'font-normal leading-loose',
    },
  },
  [ThemeId.ORCHID]: {
    id: ThemeId.ORCHID,
    name: 'Dark Orchid',
    description: 'Deep plum tones with electric magenta highlights. Creative and bold.',
    colors: {
      primary: '#86198f', // Fuchsia 800
      secondary: '#4a044e', // Fuchsia 950
      accent: '#f472b6', // Pink 400
      background: '#0f172a', // Slate 900
      text: '#cbd5e1', // Slate 300
      heading: '#f8fafc', // Slate 50
      overlay: 'rgba(134, 25, 143, 0.2)',
    },
    fonts: {
      heading: 'font-bold tracking-tighter',
      body: 'font-medium leading-relaxed',
    },
  },
};
