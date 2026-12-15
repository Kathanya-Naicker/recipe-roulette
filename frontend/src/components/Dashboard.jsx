const Dashboard = ({ recipes }) => {
  const favourites = recipes.filter(r => r.is_favourite === 1)

  // reduce walks through the list and adds up one number
  const totalCooked = recipes.reduce((sum, r) => sum + (r.times_cooked || 0), 0)
  // reduce again, this time keeping track of the recipe with the highest count
  const mostCooked = recipes.reduce(
    (best, r) => (!best || r.times_cooked > best.times_cooked ? r : best),
    null
  )

  const categories = ['breakfast', 'lunch', 'dinner', 'dessert']

  return (
    <div className="dashboard">
      <div className="stat-grid">
        <div className="stat">
          <span className="stat-number">{recipes.length}</span>
          <span className="stat-label">Recipes saved</span>
        </div>
        <div className="stat">
          <span className="stat-number">{favourites.length}</span>
          <span className="stat-label">Favourites</span>
        </div>
        <div className="stat">
          <span className="stat-number">{totalCooked}</span>
          <span className="stat-label">Meals cooked</span>
        </div>
      </div>

      <div className="recipe-card">
        <h2>🏆 Most cooked</h2>
        {mostCooked && mostCooked.times_cooked > 0 ? (
          <p>
            {mostCooked.name} ({mostCooked.times_cooked}×)
          </p>
        ) : (
          <p>Nothing yet. Press "Cooked it!" on a recipe.</p>
        )}
      </div>

      <div className="recipe-card">
        <h2>⭐ Favourites</h2>
        {favourites.length === 0 ? (
          <p>No favourites yet. Tap the star on a recipe.</p>
        ) : (
          <ul>
            {favourites.map(r => (
              <li key={r.id}>{r.name}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="recipe-card">
        <h2>By category</h2>
        <ul>
          {categories.map(c => (
            <li key={c}>
              {c}: {recipes.filter(r => r.category === c).length}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Dashboard