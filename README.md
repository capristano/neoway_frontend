# Neoway Frontend

This is a React application built with Vite and Material UI (MUI v5) that consumes the **Neoway Backend** API.

It provides:

- User registration and login (JWT-based)
- CPF/CNPJ management (create, list, block/unblock, delete)
- Server status panel reading `/api/status`
- Backend-driven sorting and pagination for `/api/person`

The app uses a **dark theme** and a clean UI focused on the technical test requirements.

---

## Requirements

- Node.js (v18 or higher)
- npm
- Docker and Docker Compose (optional, for container-based run)
- A running instance of the **Neoway Backend** API
- Run the backend app available here `https://github.com/capristano/neoway_backend`
- The frontend assumes the backend is running on **http://localhost:4000**.

## Setup on DEV environment

### 1. Clone the repository

```bash
git clone https://github.com/capristano/neoway_frontend
cd neoway_frontend
```

### 2. Install dependencies

```bash
npm install
```

## Scripts

Starts Vite dev server (hot reload).

```bash
npm run dev
```

Builds the production bundle.

```bash
npm run build
```

Serves the built app locally for preview.

```bash
npm run preview
```

## Running the frontend with Docker Compose

You can run the frontend in a container using Docker Compose.

From the frontend project root:

```bash
docker-compose up
```
