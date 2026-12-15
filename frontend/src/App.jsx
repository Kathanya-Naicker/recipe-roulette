import { useState, useEffect } from 'react'
import recipeService from './services/recipes'
import RecipeCard from './components/RecipeCard'
import RecipeForm from './components/RecipeForm'
import SpinPage from './components/SpinPage'
import Dashboard from './components/Dashboard'

const App = () => {
  const [recipes, setRecipes] = useState([])
  const [error, setError] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [page, setPage] = useState('recipes') // 'recipes', 'spin' or 'dashboard'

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

  const updateRecipe = (id, updatedRecipe) => {
    return recipeService
      .update(id, updatedRecipe)
      .then(saved => {
        setRecipes(recipes.map(r => (r.id === id ? saved : r)))
        setEditingId(null)
        setError(null)
        return true
      })
      .catch(() => {
        setError('Could not update the recipe.')
        return false
      })
  }

  const deleteRecipe = (recipe) => {
    if (!window.confirm(`Delete "${recipe.name}"?`)) return

    recipeService
      .remove(recipe.id)
      .then(() => {
        setRecipes(recipes.filter(r => r.id !== recipe.id))
        setError(null)
      })
      .catch(() => setError('Could not delete the recipe.'))
  }

    const toggleFavourite = (recipe) => {
    recipeService
      .toggleFavourite(recipe.id)
      .then(saved => {
        setRecipes(recipes.map(r => (r.id === saved.id ? saved : r)))
        setError(null)
      })
      .catch(() => setError('Could not update the favourite.'))
  }

  const markCooked = (recipe) => {
    recipeService
      .markCooked(recipe.id)
      .then(saved => {
        setRecipes(recipes.map(r => (r.id === saved.id ? saved : r)))
        setError(null)
      })
      .catch(() => setError('Could not update the cooked count.'))
  }
  
    const markUncooked = (recipe) => {
    recipeService
      .markUncooked(recipe.id)
      .then(saved => {
        setRecipes(recipes.map(r => (r.id === saved.id ? saved : r)))
        setError(null)
      })
      .catch(() => setError('Could not update the cooked count.'))
  }

  return (
    <div className="app">
      <header>
        <h1>🎰 Recipe Roulette</h1>
        <p>Can't decide what to cook? Let the app decide.</p>
      </header>

      <nav className="tabs">
        <button
          className={page === 'recipes' ? 'tab active' : 'tab'}
          onClick={() => setPage('recipes')}
        >
          📖 Recipes
        </button>
        <button
          className={page === 'spin' ? 'tab active' : 'tab'}
          onClick={() => setPage('spin')}
        >
          🎰 Spin
        </button>
        <button
          className={page === 'dashboard' ? 'tab active' : 'tab'}
          onClick={() => setPage('dashboard')}
        >
          📊 Dashboard
        </button>
      </nav>

      {error && <p className="error">{error}</p>}

      {page === 'recipes' && (
        <>
          <div className="recipe-grid">
            {recipes.map(recipe =>
              recipe.id === editingId ? (
                <RecipeForm
                  key={recipe.id}
                  recipe={recipe}
                  onSave={(updated) => updateRecipe(recipe.id, updated)}
                  onCancel={() => setEditingId(null)}
                />
              ) : (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onEdit={setEditingId}
                  onDelete={deleteRecipe}
                  onToggleFavourite={toggleFavourite}
                  onCooked={markCooked}
                  onUncooked={markUncooked}
                />
              )
            )}
          </div>

          <RecipeForm onSave={addRecipe} />
        </>
      )}

      {page === 'spin' && <SpinPage recipes={recipes} />}

      {page === 'dashboard' && <Dashboard recipes={recipes} />}
    </div>
  )
}

export default App