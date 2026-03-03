// // import { defineConfig } from 'vite'
// // import react from '@vitejs/plugin-react'
// // import tailwindcss from '@tailwindcss/vite'

// // export default defineConfig({
// //   plugins: [react(), tailwindcss()],
// //   server: { port: 5173, proxy: { '/api': { target: 'http://localhost:5000', changeOrigin: true } } },
// // })


// import { defineConfig, loadEnv } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';

// export default ({ mode }) => {
//   // Load env based on mode
//   const env = loadEnv(mode, process.cwd(), '');

//   return defineConfig({
//     plugins: [react(), tailwindcss()],
//     server: {
//       port: 5173,
//       proxy: {
//         '/api': {
//           target: env.VITE_API_BASE_URL || 'http://localhost:5000/api',
//           changeOrigin: true,
//           secure: false,
//           rewrite: (path) => path.replace(/^\/api/, ''),
//         },
//       },
//     },
//   });
// };





import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const isProd = mode === "production";

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173, // only dev
      proxy: {
        "/api": {
          target: isProd
            ? "https://admin.credspy.com"
            : "http://localhost:5000", // dev backend
          changeOrigin: true,
          secure: isProd, // https check
        },
      },
    },
    build: {
      outDir: "dist",
      sourcemap: !isProd,
    },
  };
});
