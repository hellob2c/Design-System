import type { Config } from 'tailwindcss';

const sharedPreset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        dsPrimary: 'var(--ds-brand-primary)',
        dsPrimaryHover: 'var(--ds-brand-primary-hover)',
        dsNavy: 'var(--ds-brand-navy)',
        dsNavySubtle: 'var(--ds-brand-navy-subtle)',
        dsAccent: 'var(--ds-accent-blue)'
      },
      borderRadius: {
        dsMd: 'var(--ds-radius-md)'
      }
    }
  }
};

export default sharedPreset;
