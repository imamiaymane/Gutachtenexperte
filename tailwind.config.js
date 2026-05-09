/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#060B16',
        deep: '#0A1224',
        panel: '#101C34',
        accent: '#2EA7FF',
        gold: '#C8A96B'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(46,167,255,0.4), 0 0 36px rgba(46,167,255,0.25)',
        card: '0 20px 50px rgba(2,8,23,0.55)'
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at 20% 20%, rgba(46,167,255,0.22), transparent 40%), radial-gradient(circle at 80% 0%, rgba(200,169,107,0.18), transparent 38%), linear-gradient(140deg, #060B16 0%, #0A1224 65%, #070E1B 100%)'
      }
    }
  },
  plugins: []
};
