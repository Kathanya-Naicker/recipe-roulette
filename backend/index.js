const express = require('express')
const cors = require('cors')
const db = require('./db')
const path = require('path')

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
  const { category, maxTime } = req.query

  // Build the SQL step by step, adding a filter only if it was asked for
  let sql = 'SELECT * FROM recipes WHERE 1=1'
  const params = []

  if (category) {
    sql += ' AND category = ?'
    params.push(category)
  }
  if (maxTime) {
    sql += ' AND cook_time <= ?'
    params.push(Number(maxTime))
  }

  sql += ' ORDER BY RANDOM() LIMIT 1'

  const recipe = db.prepare(sql).get(...params)
  if (!recipe) {
    return res.status(404).json({ error: 'No recipes match' })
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

// PUT: update a recipe
app.put('/api/recipes/:id', (req, res) => {
  const { name, category, cook_time, instructions, ingredients } = req.body
  const id = req.params.id

  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }

  const existing = db.prepare('SELECT id FROM recipes WHERE id = ?').get(id)
  if (!existing) {
    return res.status(404).json({ error: 'Recipe not found' })
  }

  // A transaction means "do all of these steps, or none of them"
  const updateRecipe = db.transaction(() => {
    db.prepare(
      'UPDATE recipes SET name = ?, category = ?, cook_time = ?, instructions = ? WHERE id = ?'
    ).run(name, category, cook_time, instructions, id)

    // Simplest way to edit ingredients: delete the old ones, insert the new list
    db.prepare('DELETE FROM ingredients WHERE recipe_id = ?').run(id)
    const insertIngredient = db.prepare('INSERT INTO ingredients (recipe_id, name) VALUES (?, ?)')
    for (const ingredient of ingredients || []) {
      insertIngredient.run(id, ingredient)
    }
  })
  updateRecipe()

  res.json(getRecipeById(id))
})

// DELETE: remove a recipe (its ingredients go too, thanks to ON DELETE CASCADE)
app.delete('/api/recipes/:id', (req, res) => {
  const result = db.prepare('DELETE FROM recipes WHERE id = ?').run(req.params.id)
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Recipe not found' })
  }
  res.status(204).end()
})

// PATCH: flip a recipe between favourite and not favourite
app.patch('/api/recipes/:id/favourite', (req, res) => {
  const result = db
  .prepare('UPDATE recipes SET times_cooked = COALESCE(times_cooked, 0) + 1 WHERE id = ?')    .run(req.params.id)

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Recipe not found' })
  }
  res.json(getRecipeById(req.params.id))
})

// POST: add 1 to the "times cooked" counter
app.post('/api/recipes/:id/cooked', (req, res) => {
  const result = db
    .prepare('UPDATE recipes SET times_cooked = times_cooked + 1 WHERE id = ?')
    .run(req.params.id)

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Recipe not found' })
  }
  res.json(getRecipeById(req.params.id))
})

// POST: subtract 1 from "times cooked" (never goes below 0)
app.post('/api/recipes/:id/uncooked', (req, res) => {
  const result = db
    .prepare('UPDATE recipes SET times_cooked = MAX(COALESCE(times_cooked, 0) - 1, 0) WHERE id = ?')
    .run(req.params.id)

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Recipe not found' })
  }
  res.json(getRecipeById(req.params.id))
})

// In production, Express also serves the built React app
app.use(express.static(path.join(__dirname, '../frontend/dist')))

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})