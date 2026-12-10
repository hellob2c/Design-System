import type { Config } from 'tailwindcss';
import sharedPreset from '../../shared/tailwind.preset';

const config: Config = {
  presets: [sharedPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../shared/ds-ui/src/**/*.{ts,tsx}'
  ]
};

export default config;
