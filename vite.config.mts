import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
// eslint-disable-next-line no-unused-vars
import type { UserConfigExport } from "vite";
import dts from "vite-plugin-dts";
import { configDefaults, defineConfig } from "vitest/config";
import pkg, { name } from "./package.json";

const app = async (): Promise<UserConfigExport> => {
  /**
   * Removes everything before the last
   * @octocat/library-repo -> library-repo
   * vite-component-library-template -> vite-component-library-template
   */
  const formattedName = name.match(/[^/]+$/)?.[0] ?? name;

  return defineConfig({
    plugins: [
      react(),
      dts({
        insertTypesEntry: true,
      }),
      tailwindcss(),
    ],
    build: {
      lib: {
        entry: path.resolve(__dirname, "src/lib/index.ts"),
        name: formattedName,
        formats: ["es"], // ['es', 'umd'],
        fileName: (format) => `${formattedName}.${format}.js`,
      },
      rollupOptions: {
        external: [
          ...Object.keys(pkg.peerDependencies || {}),
          "react/jsx-runtime",
          "tailwindcss",
          // old entries: // 'react', 'react/jsx-runtime', 'react-dom', 'tailwindcss', 'bootstrap', 'react-bootstrap'
        ],
        output: {
          globals: {
            react: "React",
            "react/jsx-runtime": "react/jsx-runtime",
            "react-dom": "ReactDOM",
            tailwindcss: "tailwindcss",
          },
        },
      },
    },
    test: {
      globals: true,
      environment: "jsdom",
      coverage: {
        exclude: [
          ...(configDefaults.coverage.exclude ?? []),
          "**/storybook-static/*",
          "**/*.stories.tsx",
          "**/*.config.js",
        ],
      },
    },
  });
};
// https://vitejs.dev/config/
export default app;
