import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves project sites from /<repo>/. Override with VITE_BASE=/ for a custom domain.
export default defineConfig({ base: process.env.VITE_BASE ?? '/Nimoh-Modern-Kitchen/', plugins: [react()] })
