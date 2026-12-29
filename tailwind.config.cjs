/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,html}",
  ],
  theme: {
    extend: {
      // Couleurs du site : elles sont définies ici, et nulle part ailleurs.
      colors: {
        nuit: '#0F1923',          // fond sombre, texte principal
        orange: {
          DEFAULT: '#E06732',     // fonds, boutons, traits
          fonce: '#A9441A',       // texte sur fond clair
          survol: '#7E3010',      // lien sur fond clair, au survol
          clair: '#F08A5B',       // texte sur fond sombre
        },
        creme: {
          DEFAULT: '#F7F4EF',     // fond clair
          fonce: '#EBE5DB',       // fond clair secondaire
        },
        trait: {
          DEFAULT: '#CFC7BA',     // traits sur fond clair
          sombre: '#2C3A48',      // traits sur fond sombre
          bouton: '#5C6B79',      // contour des boutons sur fond sombre
        },
        gris: {
          DEFAULT: '#4A4640',     // texte secondaire sur fond clair
          clair: '#D3D8DC',       // texte secondaire sur fond sombre
        },
      },
      fontFamily: {
        titre: ['"Cormorant Garamond"', 'serif'],
        texte: ['Syne', 'sans-serif'],
      },
      // Les tailles s'adaptent à la largeur de l'écran : minimum, idéal, maximum.
      fontSize: {
        'titre-1': ['clamp(46px, 5.7vw, 82px)', { lineHeight: '1', letterSpacing: '-0.015em' }],
        'titre-2': ['clamp(36px, 4.2vw, 58px)', { lineHeight: '1.06' }],
      },
      maxWidth: {
        page: '1240px',
      },
      // À partir de 900 px, le menu complet remplace le bouton « Menu ».
      screens: {
        nav: '900px',
      },
    },
  },
  plugins: [],
}
