module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx,html}", ".storybook/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#2563eb',
          600: '#1e40af'
        }
      },
      boxShadow: {
        'soft': '0 6px 20px rgba(16,24,40,0.08)'
      },
      transitionProperty: {
        'height': 'height'
      }
    }
  },
  plugins: []
};
