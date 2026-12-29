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
          blue:       '#43ACD0',
          'blue-l':   '#E7F6FB',
          green:      '#7BBF3E',
          'green-l':  '#EEF7E4',
          orange:     '#FFA51B',
          'orange-l': '#FFF4E4',
          dark:       '#172C4D',
          ivory:      '#F5F8F7',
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