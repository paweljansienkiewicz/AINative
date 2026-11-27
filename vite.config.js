import { defineConfig } from 'vite';

export default defineConfig({
  // Local development stays at /; hosting can specify a repository subpath.
  base: process.env.VITE_BASE_PATH || '/',
});
