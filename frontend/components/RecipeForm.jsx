import {useState} from 'react'

const RecipeForm = ({onAdd}) => {
    const [name, setName] = useState('')
    const [category, setCategory] = useState('dinner')
    const [cookTime, steCookTime] = useState('')
    const [ingredients, setIngredients] = useState('')
    const [instructions, setInstructions] = useState('')

    const handleSubmit =(event) => {
        event.preventDefault()

        const newRecipe= {
            name,
            category,
            cook_time: Number(cookTime),
            instructions,

            ingredients: ingredients
            .split('/n')
            .map(line => line.trim())
            .filter(line => line !== ''),
        }

        onAdd(newRecipe).then(success => {
            if(success) {
                setName('')
                setCategory('dinner')
                setCookTime('')
                setIngredients('')
                setInstructions('')
            }
        } )
    }

    return(
        <form className="recipe-form" onSubmit={handleSubmit}>
            <h2>Add a recipe</h2>

            <label>
                Name
                <input value= {name} onChange= {e => setName(e.target.value)} required/>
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

      <button type="submit">Save recipe</button>
    </form>
    )
}
export default RecipeForm