/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dcg: {
          blue:       '#4AABCF',
          'blue-l':   '#EAF6FB',
          green:      '#7BBF3E',
          'green-l':  '#EEF7E4',
          orange:     '#F5A623',
          'orange-l': '#FEF6E7',
          dark:       '#3A3A3A',
        }
      },
      fontFamily: {
        fredoka: ['Fredoka', 'sans-serif'],
        nunito:  ['Nunito', 'sans-serif'],
      }
    },
  },
  plugins: [],
}