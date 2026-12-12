# MovieGuide

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?logo=javascript&logoColor=111111)
![TMDB](https://img.shields.io/badge/Powered%20by-TMDB-01D277)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, responsive movie discovery application for finding films, viewing detailed information, and managing a personal favorites and watchlist collection.

[Live Demo](#) · [Features](#features) · [Getting Started](#getting-started) · [Project Structure](#project-structure)

</div>

---

## Overview

**MovieGuide** is a cinematic movie discovery interface built with React and Vite. It uses The Movie Database (TMDB) API to provide live movie search, popular and trending collections, top-rated and upcoming films, genres, ratings, cast information, trailers, and related titles.

The app also includes browser-based demo authentication and persistent favorites, watchlists, profile details, and recently viewed movies.

---

## Features

- Live movie search with title suggestions
- Browse popular, trending, top-rated, and upcoming movies
- Filter by genre, minimum rating, and release date or rating
- Detailed movie pages with posters, backdrops, ratings, runtime, genres, and overview
- Official YouTube trailers
- Top cast and similar movie recommendations
- Add and remove movies from favorites
- Create and manage a personal watchlist
- View recently opened movies
- Demo registration and login
- Editable user profile and avatar
- Responsive desktop, tablet, and mobile layouts
- Loading skeletons, empty states, errors, and pagination

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| React Router DOM | Client-side routing and protected routes |
| Vite 8 | Development server and production bundling |
| TMDB API | Movie, genre, cast, trailer, and image data |
| CSS | Cinematic dark theme and responsive layout |
| LocalStorage | Demo authentication and saved user collections |
| ESLint | JavaScript and React code quality |

---

## Screens and Routes

| Route | Description |
|---|---|
| `/` | Search for movies and apply filters |
| `/movies` | Popular movies |
| `/trending` | Trending movies for the week |
| `/top-rated` | Highest-rated movies |
| `/upcoming` | Upcoming releases |
| `/movie/:id` | Full movie details, trailer, cast, and similar movies |
| `/login` | Demo login |
| `/register` | Demo account registration |
| `/favorites` | Saved favorite movies |
| `/watchlist` | Personal watchlist |
| `/profile` | Profile settings and viewing history |

Favorites, watchlists, and profile routes are protected. Demo authentication is stored in the browser and does not connect to a backend service.

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm or another compatible package manager
- A free TMDB API key

### 1. Clone the repository

```bash
git clone https://github.com/AkkunoorSaicharan/movieguide.git
cd movieguide
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure TMDB

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Then replace the example value:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

> Never commit `.env` or expose a private API key in source code. `.env` is already excluded by `.gitignore`.

To create a key:

1. Create an account at [The Movie Database](https://www.themoviedb.org/signup).
2. Open **Account settings > API**.
3. Request an API key for a developer application.
4. Copy the API key into `.env`.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal, typically `http://localhost:5173`.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Production Build

```bash
npm run build
npm run preview
```

The generated production files are placed in the `dist` directory.

---

## Project Structure

```text
movieguide/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Images and bundled visual assets
│   ├── components/         # Reusable UI components
│   │   ├── FilterBar/
│   │   ├── Footer/
│   │   ├── MovieCard/
│   │   ├── Navbar/
│   │   ├── ProtectedRoute/
│   │   ├── SearchBar/
│   │   └── SkeletonCard/
│   ├── context/            # Authentication and movie state
│   ├── pages/              # Application routes and page layouts
│   ├── services/           # TMDB API integration
│   ├── utils/              # Browser storage helpers
│   ├── App.jsx             # Routes and application providers
│   ├── App.css             # Shared cinematic design system
│   └── main.jsx            # React entry point
├── .env.example            # Environment variable template
├── .gitignore
├── package.json
└── vite.config.js
```

---

## Browser Data

MovieGuide stores demo application data in the browser with `localStorage`.

Stored information may include:

- Demo account details
- Profile name and avatar
- Favorite movies
- Watchlist movies
- Recently viewed movies

Clearing browser storage removes this data. It is suitable for demonstration and frontend learning, not as a secure production authentication system.

---

## Deployment

The app can be deployed to Vite-compatible static hosts such as Netlify, Vercel, GitHub Pages, or Cloudflare Pages.

For each deployment provider:

1. Set `VITE_TMDB_API_KEY` as an environment variable.
2. Build with `npm run build`.
3. Publish the `dist` directory.
4. Configure the host to rewrite application routes to `index.html` for React Router.

Example build settings:

```text
Build command: npm run build
Publish directory: dist
Node.js: 18+
```

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add your feature"
   ```

4. Push the branch:

   ```bash
   git push origin feature/your-feature-name
   ```

5. Open a pull request.

Please keep changes focused, preserve existing behavior, and run `npm run build` before submitting.

---

## Troubleshooting

### Movies do not load

- Confirm `.env` exists in the project root.
- Confirm `VITE_TMDB_API_KEY` contains a valid key.
- Restart the Vite development server after adding or changing `.env`.
- Check the browser console and Network tab for TMDB errors.

### Login or registration is not persistent

Authentication uses `localStorage`. It only persists in the same browser and origin.

### Images or data are missing

Some TMDB records do not include posters, backdrops, profiles, trailers, or similar titles. The app includes fallbacks or skips unavailable sections.

---

## License

This project is available under the MIT License. See the repository license file if one is included.

Movie data, posters, and images are provided by [The Movie Database](https://www.themoviedb.org/) and remain subject to TMDB terms.

---

## Author

Created by **Akkunoor Saicharan**

- GitHub: [@AkkunoorSaicharan](https://github.com/AkkunoorSaicharan)
