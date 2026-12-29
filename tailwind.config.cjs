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
          attente: '#D5CCBE',     // emplacement d'une image à venir
          jour: '#F4E3D8',        // jour disponible dans l'agenda
        },
        trait: {
          DEFAULT: '#CFC7BA',     // traits sur fond clair
          sombre: '#2C3A48',      // traits sur fond sombre
          bouton: '#5C6B79',      // contour des boutons sur fond sombre
          champ: '#857E73',       // contour des champs de formulaire
        },
        gris: {
          DEFAULT: '#4A4640',     // texte secondaire sur fond clair
          clair: '#D3D8DC',       // texte secondaire sur fond sombre
          pale: '#AEB7BF',        // petite note sur fond sombre
        },
        // Uniquement pour le dessin de la boutique, sur l'accueil.
        boutique: {
          mur: '#213243',
          corniche: '#30465B',
          enseigne: '#0B131B',
          porte: '#142130',
          vitre: '#1C2D3D',
          lumiere: '#F2B98F',
          barre: '#E4DDD2',
          puce: '#8A8177',
          etagere: '#E9DFD0',
          produit: '#C98B5E',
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
      spacing: {
        section: 'clamp(64px, 8vw, 112px)', // espace au-dessus et au-dessous d'une partie de page
      },
      maxWidth: {
        page: 'calc(1240px + 48px)', // 1240 px de contenu, plus 24 px de marge de chaque côté
      },
      // À partir de 920 px, le menu complet remplace le bouton « Menu ».
      screens: {
        nav: '920px',
      },
    },
  },
  plugins: [],
}
