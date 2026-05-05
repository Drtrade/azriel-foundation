/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50:'#f0f7f0',100:'#d6ead6',200:'#aed1ae',300:'#7bb07b',
          400:'#4e8f4e',500:'#2d6e2d',600:'#1c5a1c',700:'#144514',
          800:'#0d310d',900:'#071e07',950:'#030f03',
        },
        gold: {
          50:'#fdf8ec',100:'#f9edcc',200:'#f3d88a',300:'#e8bb45',
          400:'#d4a017',500:'#b08010',600:'#8a620c',700:'#63470a',
          800:'#3d2c07',900:'#1a1203',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"','Georgia','serif'],
        body: ['"DM Sans"','system-ui','sans-serif'],
      },
      spacing: { '18':'4.5rem','22':'5.5rem','30':'7.5rem','128':'32rem' },
      maxWidth: { '8xl':'88rem','9xl':'96rem' },
      animation: {
        'fade-up':'fadeUp 0.6s ease-out forwards',
        'fade-in':'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp:{'0%':{opacity:'0',transform:'translateY(24px)'},'100%':{opacity:'1',transform:'translateY(0)'}},
        fadeIn:{'0%':{opacity:'0'},'100%':{opacity:'1'}},
      },
    },
  },
  borderRadius: { 'xs': '2px', 'sm': '4px' },
    plugins: [],
}
