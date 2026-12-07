import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.novapay.app',
  appName: 'Nova Pay',
  webDir: 'dist',
  server: {
    // Allow navigation to external URLs (for web fallback)
    allowNavigation: ['novapay.app', '*.novapay.app'],
  },
};

export default config;
