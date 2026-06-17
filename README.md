# WriteSpace

A local React blog application with role-based access control. Built with Vite, React 18, and Tailwind CSS. All data persisted in localStorage — no backend required.

## Tech Stack

- React 18 (JavaScript/JSX only)
- Vite 5
- Tailwind CSS 3.4
- React Router DOM v6
- localStorage for persistence

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Default Admin Credentials

- **Username:** admin
- **Password:** adminpw

## Project Structure

```
src/
├── components/       # Reusable UI components (Navbar, ProtectedRoute, etc.)
├── pages/            # Route-level page components (Home, Login, Dashboard, etc.)
└── utils/            # Helpers and shared logic (auth, storage, constants)
```

## License

This project is private and proprietary.
