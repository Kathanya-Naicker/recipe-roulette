const express = require('express')
const cors = require('cors')
const db = require('./db')

const app = express()
app.use(cors())
app.use(express.json())

// Helper: get the list of ingredient names for one recipe
const getIngredients = (recipeId) => {
  return db
    .prepare('SELECT name FROM ingredients WHERE recipe_id = ?')
    .all(recipeId)
    .map(row => row.name)
}

// Helper: get one recipe (with its ingredients) by id
const getRecipeById = (id) => {
  const recipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(id)
  if (!recipe) return null
  return { ...recipe, ingredients: getIngredients(recipe.id) }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// GET all recipes
app.get('/api/recipes', (req, res) => {
  const recipes = db.prepare('SELECT * FROM recipes').all()
  const withIngredients = recipes.map(recipe => ({
    ...recipe,
    ingredients: getIngredients(recipe.id)
  }))
  res.json(withIngredients)
})

// GET a random recipe 🎰
// This MUST come before /api/recipes/:id (explained below)
app.get('/api/recipes/random', (req, res) => {
  const recipe = db.prepare('SELECT * FROM recipes ORDER BY RANDOM() LIMIT 1').get()
  if (!recipe) {
    return res.status(404).json({ error: 'No recipes yet' })
  }
  res.json({ ...recipe, ingredients: getIngredients(recipe.id) })
})

// GET one recipe by id
app.get('/api/recipes/:id', (req, res) => {
  const recipe = getRecipeById(req.params.id)
  if (!recipe) {
    return res.status(404).json({ error: 'Recipe not found' })
  }
  res.json(recipe)
})

// POST a new recipe
app.post('/api/recipes', (req, res) => {
  const { name, category, cook_time, instructions, ingredients } = req.body

  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }

  const result = db
    .prepare('INSERT INTO recipes (name, category, cook_time, instructions) VALUES (?, ?, ?, ?)')
    .run(name, category, cook_time, instructions)

  const insertIngredient = db.prepare('INSERT INTO ingredients (recipe_id, name) VALUES (?, ?)')
  for (const ingredient of ingredients || []) {
    insertIngredient.run(result.lastInsertRowid, ingredient)
  }

  res.status(201).json(getRecipeById(result.lastInsertRowid))
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})