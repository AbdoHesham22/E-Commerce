/** @type {import('tailwindcss').Config} */
export default {
   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
   theme: {
      screens: {
         xl: '1220px',
         lg: '1185px',
         md: '950px',
         sm: '775px',
         xs: '615px',
      },
      extend: {
         fontFamily: {
            sans: ['Poppins', 'sans-serif'],
         },
         colors: {
            brandRed: '#DB4444',
            bgBody: '#fafafa',
            lemon: '#00FF66',
         },

         keyframes: {
            'fade-in': {
               '0%': { opacity: '0', transform: 'translateY(20px)' },
               '100%': { opacity: '1', transform: 'translateY(0)' },
            },
         },
         animation: {
            'fade-in': 'fade-in 0.5s ease-out',
         },
      },
   },
   plugins: [],
};
