import { useState, useEffect } from 'react'
import recipeService from './services/recipes'
import RecipeCard from './components/RecipeCard'
import RecipeForm from './components/RecipeForm'

const App = () => {
  const [recipes, setRecipes] = useState([])
  const [error, setError] = useState(null)

  // Runs once when the page loads: fetch all recipes
  useEffect(() => {
    recipeService
      .getAll()
      .then(data => setRecipes(data))
      .catch(() => setError('Could not load recipes. Is the backend running?'))
  }, [])

  const addRecipe = (newRecipe) => {
    return recipeService
      .create(newRecipe)
      .then(savedRecipe => {
        setRecipes(recipes.concat(savedRecipe))
        setError(null)
        return true
      })
      .catch(() => {
        setError('Could not save the recipe.')
        return false
      })
  }

  return (
    <div className="app">
      <header>
        <h1>🎰 Recipe Roulette</h1>
        <p>Can't decide what to cook? Let the app decide.</p>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="recipe-grid">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      <RecipeForm onAdd={addRecipe} />
    </div>
  )
}

export default App