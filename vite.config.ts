import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks - librerías principales
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-ui': [
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-select',
            '@radix-ui/react-tabs',
            '@radix-ui/react-toast',
            '@radix-ui/react-tooltip'
          ],
          'vendor-query': ['@tanstack/react-query'],
          'vendor-icons': ['lucide-react'],

          // UI Components chunks
          'ui-components': [
            './src/components/ui/button.tsx',
            './src/components/ui/input.tsx',
            './src/components/ui/card.tsx',
            './src/components/ui/badge.tsx'
          ],

          // Layout chunks
          'layout': [
            './src/components/layout/MainLayout.tsx',
            './src/components/layout/Navbar.tsx',
            './src/components/layout/Footer.tsx'
          ],

          // Utils chunks
          'utils': [
            './src/lib/utils.ts',
            './src/utils/sectionData.ts'
          ]
        }
      }
    }
  }
}));
