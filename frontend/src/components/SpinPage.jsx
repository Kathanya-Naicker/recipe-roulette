import { useState, useEffect, useRef } from 'react'
import recipeService from '../services/recipes'

const SpinPage = ({ recipes }) => {
  const [category, setCategory] = useState('')
  const [maxTime, setMaxTime] = useState('')
  const [spinning, setSpinning] = useState(false)
  const [flashName, setFlashName] = useState('?')
  const [winner, setWinner] = useState(null)
  const [message, setMessage] = useState(null)

  // useRef stores the timer id without causing a re-render when it changes
  const intervalRef = useRef(null)

  // Cleanup: if you leave the page mid-spin, stop the timer
  useEffect(() => {
    return () => clearInterval(intervalRef.current)
  }, [])

  const spin = () => {
    if (recipes.length === 0) {
      setMessage('Add some recipes first!')
      return
    }

    setSpinning(true)
    setWinner(null)
    setMessage(null)

    // Every 100ms, flash a random recipe name (just for show)
    intervalRef.current = setInterval(() => {
      const random = recipes[Math.floor(Math.random() * recipes.length)]
      setFlashName(random.name)
    }, 100)

    // The real winner comes from the backend
    const request = recipeService
      .getRandom({ category, maxTime })
      .catch(() => null) // a 404 or error becomes "no recipe"

    // A promise that finishes after 2 seconds, so the animation always lasts that long
    const delay = new Promise(resolve => setTimeout(resolve, 2000))

    // Wait for BOTH the backend and the 2 seconds, then reveal the result
    Promise.all([request, delay]).then(([recipe]) => {
      clearInterval(intervalRef.current)
      setSpinning(false)

      if (recipe) {
        setWinner(recipe)
      } else {
        setMessage('No recipes match those filters. Try loosening them.')
      }
    })
  }

  const steps = winner && winner.instructions ? winner.instructions.split('\n') : []

  return (
    <div className="spin-page">
      <div className="filters">
        <label>
          Category
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">Any</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="dessert">Dessert</option>
          </select>
        </label>

        <label>
          Max cook time
          <select value={maxTime} onChange={e => setMaxTime(e.target.value)}>
            <option value="">Any</option>
            <option value="20">20 min</option>
            <option value="30">30 min</option>
            <option value="45">45 min</option>
            <option value="60">60 min</option>
          </select>
        </label>
      </div>

      <div className={spinning ? 'slot spinning' : 'slot'}>
        {spinning ? flashName : winner ? '🎉 Tonight: ' + winner.name : 'What shall we cook?'}
      </div>

      <button className="spin-button" onClick={spin} disabled={spinning}>
        {spinning ? 'Spinning...' : '🎰 Spin!'}
      </button>

      {message && <p className="error">{message}</p>}

      {winner && (
        <div className="recipe-card winner">
          <h2>{winner.name}</h2>
          <p className="meta">
            {winner.category} · {winner.cook_time} min
          </p>

          <h3>Ingredients</h3>
          <ul>
            {winner.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>

          <h3>Method</h3>
          {steps.map((step, index) => (
            <p key={index}>{step}</p>
          ))}
        </div>
      )}
    </div>
  )
}

export default SpinPage