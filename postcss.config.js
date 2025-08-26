// Even though we're using tailwind with vite for the library, Storybook needs this file (postcss.config.js) in order for styles to work.
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
