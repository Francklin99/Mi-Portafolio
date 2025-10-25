/** @type {import('tailwindcss').Config} */
export default {

  content: [
    "./src/**/*.{html,ts,scss}" // Agregar 'scss' aquí
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
      },
    },
  },
  plugins: [],
};
