const Database = require('better-sqlite3')
const path = require ('path')

//Creates recipes.sb inside backend folder
const db = new Database(path.join(__dirname, 'recipes.db'))

//SQLite only enforces foreign key if you switch them on
db.pragma('foreign_keys = ON')

//Create tables if they dont exist yet
db.exec(`
    CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    cook_time INTEGER,
    instructions TEXT,
    is_favourite INTEGER DEFAULT 0
    );
    
    CREATE TABLE IF NOT EXISTS ingredients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    recipe_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE
    );
    `)

  // Migration: add times_cooked if the table doesn't have it yet
const columns = db.prepare('PRAGMA table_info(recipes)').all().map(col => col.name)
if (!columns.includes('times_cooked')) {
  db.exec('ALTER TABLE recipes ADD COLUMN times_cooked INTEGER DEFAULT 0')
}

// Add some sample recipes the first time, so the app isn't empty
    const count = db.prepare('SELECT COUNT(*) AS total FROM recipes').get().total

if (count === 0) {
  const insertRecipe = db.prepare(
    'INSERT INTO recipes (name, category, cook_time, instructions) VALUES (?, ?, ?, ?)'
  )
  const insertIngredient = db.prepare(
    'INSERT INTO ingredients (recipe_id, name) VALUES (?, ?)'
  )

  const samples = [
    {
      name: 'Butter Chicken',
      category: 'dinner',
      cook_time: 50,
      instructions:
        '1. Mix the chicken with the yoghurt, half the spices, the garlic, ginger and a pinch of salt. Leave for 30 minutes.\n' +
        '2. Brown the chicken in 1 tbsp butter in a hot pan, then set it aside.\n' +
        '3. Melt the rest of the butter, add the onion and cook gently for 8 minutes until soft.\n' +
        '4. Add the remaining spices and stir for 1 minute, then add the tomatoes and simmer for 10 minutes.\n' +
        '5. Put the chicken back in and simmer for 10 minutes until cooked through.\n' +
        '6. Stir in the cream, sprinkle with coriander and serve with rice or naan.',
      ingredients: [
        '600 g chicken thighs, cubed', '125 ml plain yoghurt', '2 tsp garam masala',
        '1 tsp turmeric', '1 tsp chilli powder', '3 garlic cloves, grated',
        '1 tbsp grated ginger', '3 tbsp butter', '1 onion, finely chopped',
        '400 g tin chopped tomatoes', '125 ml cream', 'fresh coriander'
      ]
    },
    {
      name: 'Bobotie',
      category: 'dinner',
      cook_time: 60,
      instructions:
        '1. Heat the oven to 180°C. Soak the bread in the milk.\n' +
        '2. Fry the onion and garlic in a little oil until soft, add the curry powder and turmeric and stir for 1 minute.\n' +
        '3. Add the mince and cook until browned.\n' +
        '4. Squeeze the milk out of the bread (keep the milk!) and mash the bread into the mince with the chutney, jam, lemon juice, raisins and salt.\n' +
        '5. Spread the mixture in an ovenproof dish and press it flat.\n' +
        '6. Whisk the eggs into the saved milk, pour over the top and tuck in the bay leaves.\n' +
        '7. Bake for 35–40 minutes until the topping is set and golden. Serve with yellow rice.',
      ingredients: [
        '500 g beef mince', '1 onion, chopped', '2 garlic cloves, crushed',
        '1 slice white bread', '250 ml milk', '2 tbsp curry powder', '1 tsp turmeric',
        '2 tbsp fruit chutney', '2 tbsp apricot jam', '1 tbsp lemon juice',
        '50 g raisins', '2 eggs', '3 bay leaves'
      ]
    },
    {
      name: 'Garlic Butter Prawn Pasta',
      category: 'dinner',
      cook_time: 20,
      instructions:
        '1. Cook the pasta in salted water. Before draining, save half a cup of the pasta water.\n' +
        '2. Melt the butter in a large pan, add the garlic and chilli flakes and cook for 1 minute.\n' +
        '3. Add the prawns and cook for about 2 minutes per side until pink.\n' +
        '4. Add the lemon zest and juice, the pasta and a splash of pasta water. Toss until glossy.\n' +
        '5. Finish with parmesan and parsley.',
      ingredients: [
        '250 g linguine or spaghetti', '300 g prawns, peeled', '4 tbsp butter',
        '4 garlic cloves, sliced', 'pinch of chilli flakes', '1 lemon (zest and juice)',
        '30 g parmesan, grated', 'fresh parsley, chopped'
      ]
    },
    {
      name: 'Shakshuka',
      category: 'breakfast',
      cook_time: 30,
      instructions:
        '1. Heat the olive oil in a pan and cook the onion and pepper for 6–8 minutes until soft.\n' +
        '2. Add the garlic, cumin, paprika and chilli flakes and stir for 1 minute.\n' +
        '3. Add the tomatoes and simmer for 10 minutes until thick. Season with salt and pepper.\n' +
        '4. Make 4 small wells in the sauce and crack an egg into each.\n' +
        '5. Cover and cook for 5–8 minutes until the whites are set but the yolks are still runny.\n' +
        '6. Crumble the feta on top, add parsley and serve with crusty bread.',
      ingredients: [
        '2 tbsp olive oil', '1 onion, sliced', '1 red pepper, sliced',
        '3 garlic cloves, crushed', '1 tsp ground cumin', '1 tsp smoked paprika',
        'pinch of chilli flakes', '400 g tin chopped tomatoes', '4 eggs',
        '50 g feta', 'fresh parsley', 'crusty bread'
      ]
    },
    {
      name: 'Smash Burgers',
      category: 'lunch',
      cook_time: 25,
      instructions:
        '1. Make the sauce by mixing the mayonnaise, tomato sauce, mustard and chopped pickles.\n' +
        '2. Roll the mince into 8 balls. Toast the buns cut-side down.\n' +
        '3. Heat a heavy pan until it is very hot. Add a ball and smash it flat with a spatula. Season with salt and pepper.\n' +
        '4. Cook for 2 minutes until the edges are crispy, flip, add a cheese slice and cook for 1 more minute.\n' +
        '5. Stack 2 patties per bun with sauce, onion, lettuce and pickles.',
      ingredients: [
        '500 g beef mince', '4 burger buns', '4 cheddar slices', '1 onion, very thinly sliced',
        'lettuce', 'pickles', '3 tbsp mayonnaise', '1 tbsp tomato sauce', '1 tsp mustard'
      ]
    },
    {
      name: 'Malva Pudding',
      category: 'dessert',
      cook_time: 60,
      instructions:
        '1. Heat the oven to 180°C and grease an ovenproof dish.\n' +
        '2. Beat the egg and sugar until pale and fluffy, then beat in the apricot jam.\n' +
        '3. Sift the flour, bicarbonate of soda and salt together.\n' +
        '4. Melt the butter and mix it with the vinegar and milk.\n' +
        '5. Fold the flour and the milk mixture into the egg mixture, a bit at a time.\n' +
        '6. Pour into the dish and bake for about 40 minutes until golden brown.\n' +
        '7. For the sauce, heat the cream, butter, sugar and hot water until melted. Pour it over the pudding as soon as it comes out of the oven.\n' +
        '8. Serve warm with custard or ice cream.',
      ingredients: [
        '1 egg', '200 g sugar', '1 tbsp apricot jam', '140 g flour',
        '1 tsp bicarbonate of soda', 'pinch of salt', '1 tbsp butter', '1 tsp vinegar',
        '125 ml milk', 'Sauce: 125 ml cream', 'Sauce: 100 g butter',
        'Sauce: 100 g sugar', 'Sauce: 60 ml hot water'
      ]
    }
  ]

   for (const recipe of samples) {
    const result = insertRecipe.run(recipe.name, recipe.category, recipe.cook_time, recipe.instructions)
    for (const ingredient of recipe.ingredients) {
      insertIngredient.run(result.lastInsertRowid, ingredient)
    }
  }

  console.log('Added sample recipes')
}

module.exports = db
