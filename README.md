# 🎰 Recipe Roulette

Can't decide what to cook? Save your recipes and let the app spin for you.

Recipe Roulette is a full-stack recipe box. You keep your recipes in one place, mark favourites, track how often you cook each one, and press **Spin** to get a random recipe, with filters for category and cooking time.

## Screenshots

### Recipes
![Recipes page](screenshots/recipes.png)

### Spin
![Spin page](screenshots/spin.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

## Features

- Add, edit and delete recipes, with ingredients and step-by-step method
- ⭐ Favourite recipes
- 🍳 "Cooked it!" counter with undo
- 🎰 Spin page with a slot-machine animation and filters (category, max cook time)
- 📊 Dashboard with recipes saved, favourites, meals cooked, most cooked and a category breakdown
- Seeded with six sample recipes so the app is never empty

## Tech stack

- **Frontend:** React (Vite), axios
- **Backend:** Node.js, Express
- **Database:** SQLite (better-sqlite3)

## Why I built this

One of my hobbies is cooking and baking. However, I always wanted a app where I can save all my recipes in one place. Recipe Roulette also solves a problem I have every day: deciding what to cook.


## API

| Method | Route | What it does |
|--------|-------|--------------|
| GET | `/api/recipes` | List all recipes |
| GET | `/api/recipes/random` | Random recipe (optional `?category=dinner&maxTime=30`) |
| GET | `/api/recipes/:id` | One recipe |
| POST | `/api/recipes` | Create a recipe |
| PUT | `/api/recipes/:id` | Update a recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |
| PATCH | `/api/recipes/:id/favourite` | Toggle favourite |
| POST | `/api/recipes/:id/cooked` | Add 1 to the cooked count |
| POST | `/api/recipes/:id/uncooked` | Subtract 1 (never below 0) |

## Running locally

You need [Node.js](https://nodejs.org) installed.

```bash
# Backend (runs on port 3001)
cd backend
npm install
npm run dev
```

```bash
# Frontend (runs on port 5173), in a second terminal
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The database file (`backend/recipes.db`) is created automatically with six sample recipes the first time the backend starts. To reset to the original recipes, stop the backend, delete `recipes.db`, and start it again.

## Project structure

```
recipe-roulette/
├── backend/
│   ├── db.js          # SQLite setup, tables, migration, sample data
│   └── index.js       # Express routes
└── frontend/
    └── src/
        ├── components/   # RecipeCard, RecipeForm, SpinPage, Dashboard
        ├── services/     # axios calls to the API
        └── App.jsx       # Tabs and shared state
```

## Author

Kathanya Naicker, BCom Information Systems, 