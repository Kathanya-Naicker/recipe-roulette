const RecipeCard = ({ recipe, onEdit, onDelete, onToggleFavourite, onCooked, onUncooked }) => {
  const steps = recipe.instructions ? recipe.instructions.split('\n') : []

  return (
    <div className="recipe-card">
      <div className="card-header">
        <h2>{recipe.name}</h2>
        <button
          className="fav"
          onClick={() => onToggleFavourite(recipe)}
          title={recipe.is_favourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          {recipe.is_favourite ? '⭐' : '☆'}
        </button>
      </div>

      <p className="meta">
        {recipe.category} · {recipe.cook_time} min · cooked {recipe.times_cooked || 0}×
      </p>

     <div className="cooked-row">
        <span>🍳 Cooked {recipe.times_cooked || 0}×</span>
        <button
          className="undo"
          onClick={() => onUncooked(recipe)}
          disabled={!recipe.times_cooked}
          title="Undo one cooked"
        >
          −
        </button>
      </div> 

      <details>
        <summary>Show recipe</summary>

        <h3>Ingredients</h3>
        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>

        <h3>Method</h3>
        {steps.map((step, index) => (
          <p key={index}>{step}</p>
        ))}
      </details>

        <div className="card-buttons">
        <button onClick={() => onCooked(recipe)}>🍳 Cooked it!</button>
        <button className="secondary" onClick={() => onEdit(recipe.id)}>Edit</button>
        <button className="danger" onClick={() => onDelete(recipe)}>Delete</button>
      </div>
    </div>
  )
}

export default RecipeCard