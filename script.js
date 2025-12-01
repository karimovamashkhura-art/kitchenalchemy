// Implement ingredient search bar logic (multi-ingredient filter)

// Demo recipe data (can be replaced with real database data later)
const RECIPES = [
    { title: "Savory French Toast", ingredients: ["eggs", "bread", "milk", "butter"] },
    { title: "Tomato & Egg Stir-fry", ingredients: ["eggs", "tomatoes", "oil", "salt"] },
    { title: "Chickpea Smash Sandwich", ingredients: ["chickpeas", "bread", "lemon", "olive oil"] },
    { title: "Creamy Mushroom Pasta", ingredients: ["pasta", "mushroom", "cream", "garlic"] },
    { title: "Roasted Veg Bowl", ingredients: ["broccoli", "carrot", "quinoa", "olive oil"] }
  ];
  
  // Select elements from the HTML
  const recipeGrid  = document.getElementById("recipeGrid");
  const emptyState  = document.getElementById("emptyState");
  const searchInput = document.getElementById("ingredientSearch");
  const searchBtn   = document.getElementById("searchBtn");
  const clearBtn    = document.getElementById("clearBtn");
  
  // Function to render recipe cards dynamically
  function renderRecipes(list) {
    recipeGrid.innerHTML = ""; // Clear old results
  
    if (list.length === 0) {
      emptyState.hidden = false; // Show "no match" message
      return;
    }
  
    emptyState.hidden = true;
  
    list.forEach(r => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.innerHTML = `
        <h3>${r.title}</h3>
        <p><strong>Ingredients:</strong> ${r.ingredients.join(", ")}</p>
      `;
      recipeGrid.appendChild(card);
    });
  }
  
  // Function to filter recipes based on entered ingredients
  function filterRecipes() {
    const query = searchInput.value.trim().toLowerCase();
    const wanted = query.split(",").map(x => x.trim()).filter(Boolean); // split by comma, trim spaces
  
    // If input is empty, show all recipes
    if (wanted.length === 0) {
      renderRecipes(RECIPES);
      return;
    }
  
    const results = RECIPES.filter(recipe =>
      wanted.every(w => recipe.ingredients.map(i => i.toLowerCase()).includes(w))
    );
  
    renderRecipes(results);
  }
  
  // Button click events
  searchBtn.addEventListener("click", filterRecipes);
  
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderRecipes(RECIPES);
  });
  
  // Allow Enter key to trigger search
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") filterRecipes();
  });
  
  // Initial load — show all recipes
  renderRecipes(RECIPES);
  