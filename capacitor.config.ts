import { CapacitorConfig } from '@capacitor/cli';


const config: CapacitorConfig = {
  appId: 'com.adityabirla.onthego',
  appName: 'ABHI On the Go',
  webDir: 'www',
  server: {
    cleartext: false,
    androidScheme: 'https'
  },
  plugins: {
    "CapacitorHttp": {
      "enabled": true
    }
  }
};

export default config;
