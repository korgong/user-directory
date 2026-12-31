# People Directory

A React and TypeScript directory app using Vite, Redux Toolkit Query, React Router and ESLint.

## Run locally

Use Node.js 20.19+ (20.x) or 22.12+.

```sh
npm install
npm run dev
```

Open `http://localhost:3000/people`. Vite listens on `0.0.0.0:3000` for both development and preview. The directory supports search, status filtering and shareable user detail URLs such as `/people/1`.

## Commands

- `npm run dev` starts the development server.
- `npm run build` type-checks and builds the app.
- `npm run lint` runs ESLint.
- `npm run preview` serves the production build locally.

## Mock API

The Vite plugin in `vite.config.ts` serves `GET /api/users` during development and preview. Edit `mock/users.ts` to change the sample data. The app fetches this endpoint through RTK Query in `src/features/users/usersApi.ts`.

The mock runs in the Vite server. A static deployment of `dist` needs a separate API and a fallback to `index.html` for client-side routes.
