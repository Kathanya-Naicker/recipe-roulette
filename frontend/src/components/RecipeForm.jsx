import { useState } from 'react'

// If a recipe is passed in, the form is in "edit" mode and starts filled in.
const RecipeForm = ({ recipe, onSave, onCancel }) => {
  const [name, setName] = useState(recipe ? recipe.name : '')
  const [category, setCategory] = useState(recipe ? recipe.category : 'dinner')
  const [cookTime, setCookTime] = useState(recipe ? recipe.cook_time : '')
  const [ingredients, setIngredients] = useState(recipe ? recipe.ingredients.join('\n') : '')
  const [instructions, setInstructions] = useState(recipe ? recipe.instructions : '')

  const handleSubmit = (event) => {
    event.preventDefault()

    const newRecipe = {
      name,
      category,
      cook_time: Number(cookTime),
      instructions,
      ingredients: ingredients
        .split('\n')
        .map(line => line.trim())
        .filter(line => line !== ''),
    }

    onSave(newRecipe).then(success => {
      // Only clear the form when adding (editing closes the form instead)
      if (success && !recipe) {
        setName('')
        setCategory('dinner')
        setCookTime('')
        setIngredients('')
        setInstructions('')
      }
    })
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <h2>{recipe ? 'Edit recipe' : 'Add a recipe'}</h2>

      <label>
        Name
        <input value={name} onChange={e => setName(e.target.value)} required />
      </label>

      <label>
        Category
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="dessert">Dessert</option>
        </select>
      </label>

      <label>
        Cook time (minutes)
        <input
          type="number"
          min="1"
          value={cookTime}
          onChange={e => setCookTime(e.target.value)}
        />
      </label>

      <label>
        Ingredients (one per line)
        <textarea rows="5" value={ingredients} onChange={e => setIngredients(e.target.value)} />
      </label>

      <label>
        Instructions (one step per line)
        <textarea rows="5" value={instructions} onChange={e => setInstructions(e.target.value)} />
      </label>

      <div className="form-buttons">
        <button type="submit">{recipe ? 'Save changes' : 'Save recipe'}</button>
        {recipe && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default RecipeForm