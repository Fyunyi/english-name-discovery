import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/proxy': {
          target: 'https://www.dmxapi.cn',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/proxy/, '/v1/chat/completions'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              proxyReq.setHeader('Authorization', `Bearer ${env.VITE_CLAUDE_API_KEY}`);
            });
          },
        },
      },
    },
  }
})