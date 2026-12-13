import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'light-primary': '#0B1F3A',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#E6ECF5',
        'light-on-primary-container': '#0B1F3A',
        'light-secondary': '#334155',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#F1F5F9',
        'light-on-secondary-container': '#1E293B',
        'light-surface': '#FFFFFF',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F8FAFC',
        'light-surface-container': '#F1F5F9',
        'light-surface-container-high': '#E2E8F0',
        'light-on-surface': '#0F172A',
        'light-on-surface-variant': '#475569',
        'light-outline': '#64748B',
        'light-outline-variant': '#CBD5E1',
        'light-error': '#B91C1C',
        'light-on-error': '#FFFFFF',
        'light-error-container': '#FEE2E2',
        'light-on-error-container': '#7F1D1D',
        'light-in-stock': '#15803D',
        'light-on-in-stock': '#FFFFFF',
        'light-in-stock-container': '#DCFCE7',
        'light-on-in-stock-container': '#14532D',
        'light-low-stock': '#B45309',
        'light-on-low-stock': '#FFFFFF',
        'light-low-stock-container': '#FEF3C7',
        'light-on-low-stock-container': '#78350F',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'DEFAULT': '8px',
        'md': '8px',
        'lg': '8px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      fontFamily: {
        'display': ['var(--font-inter)', '"Inter"', 'sans-serif'],
        'headline': ['var(--font-inter)', '"Inter"', 'sans-serif'],
        'title': ['var(--font-inter)', '"Inter"', 'sans-serif'],
        'body': ['var(--font-inter)', '"Inter"', 'sans-serif'],
        'label': ['var(--font-inter)', '"Inter"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.75px', fontWeight: '600' }],
        'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.4px', fontWeight: '600' }],
        'headline-lg-mobile': ['22px', { lineHeight: '28px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '200ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'ease-out',
      },
    },
  },
  plugins: [forms, containerQueries],
};

export default config;
