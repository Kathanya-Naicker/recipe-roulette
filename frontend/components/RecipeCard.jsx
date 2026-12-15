const RecipeCard= ({recipe}) => {
   
    const steps = recipe.instructions ? recipe.instructions.split ('/n') : []

    return (
        <div className= "recipe-card">
            <h2>{recipe.name}</h2>
            <p className ="meta">
                {recipe.category} · {recipe.cook_time}min 
            </p>

            <details>
                <summary>Show recipe</summary>

                <h3>Ingredients</h3>
                <ul>
                    {recipe.ingredients.map ((ingredient, index)=> (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>

                <h3>Method</h3>
                {steps.map((step, index) => (
                    <p key={index}>{step}</p>
                ))}
            </details>
        </div>
    )
}

export default RecipeCard