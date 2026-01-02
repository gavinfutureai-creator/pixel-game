import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const gasUrl = env.VITE_GOOGLE_APP_SCRIPT_URL;

  return {
    base: './', // Ensures assets load correctly on GitHub Pages (relative paths)
    plugins: [react()],
    server: {
      proxy: {
        '/api/gas': {
          target: gasUrl,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/gas/, ''),
          secure: false, // GAS uses https, but useful to be permissive
        }
      }
    }
  };
})
