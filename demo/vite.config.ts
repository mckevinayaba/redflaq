import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
export default defineConfig({ root: __dirname, base: './', publicDir: path.resolve(__dirname, '../public'), plugins: [react()], resolve: { alias: { '@': path.resolve(__dirname, '../src') } }, build: { outDir: path.resolve(__dirname, '../dist-demo'), emptyOutDir: true } });
