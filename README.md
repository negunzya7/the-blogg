# The Blog

The Blog is a responsive personal blog built with Next.js, React and Tailwind CSS. The design is inspired by the [Figma community template](https://www.figma.com/design/19FOdMgw20vtu04PRVkhYH/The-Blog---A-Web-Personal-Blog--Community-?node-id=614-352).

## Features

- Featured and recent posts with images, dates and topic tags
- Article pages and filtering by topic
- Light and dark themes with saved preferences
- About, Projects and Newsletter pages
- Responsive navigation for desktop and mobile
- Newsletter registration with email validation and duplicate handling

## Getting started

Install Node.js 20.9 or later, then install the dependencies and start the development server.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
src/app/
  page.js                 Home page and topic filters
  layout.js               Shared page layout
  globals.css             Styles and responsive layouts
  data.js                 Sample articles
  components/             Header, footer and article cards
  posts/[slug]/           Article detail pages
  about-us/               About page
  projects/               Projects page
  newsletter/             Newsletter form
  api/subscribe/          Newsletter registration endpoint
public/images/            Article images and credits
```

## Commands

```bash
npm run dev     # Start the development server
npm run build   # Create a production build
npm run start   # Serve the production build
npm run lint    # Run ESLint
```

Edit `src/app/data.js` to change the sample posts. Images are stored in `public/images/`, with source links in `credits.md`.

## Newsletter storage

Registrations are saved to `.data/subscribers.json` on the server. This directory is ignored by Git. The form records signups and does not send emails. For deployment on a server with an ephemeral filesystem, connect the endpoint to persistent storage and an email service as needed.
