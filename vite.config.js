import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

const isDocker = process.env.DOCKER === 'true';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: isDocker
          ? 'http://host.docker.internal:4000'
          : 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
