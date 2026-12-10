import type { Config } from 'tailwindcss';
import sharedPreset from '../tailwind.preset';

const config: Config = {
  presets: [sharedPreset],
  content: [
    './src/**/*.{ts,tsx}',
    '../ds-ui/src/**/*.{ts,tsx}',
    '../../tenants/*/src/**/*.{ts,tsx}'
  ]
};

export default config;
