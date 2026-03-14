# Taverna de Picote

A modern, bilingual website for Taverna de Picote - a unique weekend experience venue in Picote, Portugal, featuring comfortable accommodations and authentic Saturday dinner experiences.

## Features

- **Bilingual Support**: Full Portuguese and English language support
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Stack**: Built with React 18 and TypeScript
- **Client-Side Routing**: React Router v6 for smooth navigation
- **Internationalization**: i18next for easy translation management
- **Clean UI**: Warm, inviting design with amber/orange color scheme

## Project Structure

```
taverna-de-picote/
├── public/
│   └── locales/           # Translation files
│       ├── en/
│       └── pt/
├── src/
│   ├── components/        # React components
│   │   ├── home.tsx
│   │   ├── about.tsx
│   │   ├── rooms.tsx
│   │   ├── experience.tsx
│   │   ├── contact.tsx
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   ├── App.tsx            # Main app with routing
│   ├── i18n.ts            # i18next configuration
│   └── index.tsx          # Entry point
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── netlify.toml           # Netlify deployment config
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Opens the app at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

Creates an optimized production build in the `build` folder.

## Deployment

This site is configured for Netlify deployment:

1. Connect your repository to Netlify
2. Deploy automatically on push to main branch
3. The `netlify.toml` file handles SPA routing

## Customization

### Adding New Translations

Edit the translation files in `public/locales/{lang}/translation.json`

### Changing Colors

Update the color scheme in `tailwind.config.js` and component files

### Adding New Pages

1. Create a new component in `src/components/`
2. Add a route in `src/App.tsx`
3. Add navigation links in `src/components/navbar.tsx` and `src/components/footer.tsx`

## Technologies Used

- **React 18**: UI library
- **TypeScript**: Type safety
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **i18next**: Internationalization framework
- **Create React App**: Build tooling

## License

Private - All rights reserved
