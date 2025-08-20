const recipes = [
    {
        id: "1",
        name: "Jollof Rice",
        category: "Main",
        description: "Iconic Nigerian rice dish with tomatoes and spices.",
        ingredients: ["3¾ cups long grain parboiled rice", "2-3 cups tomato stew", "Chicken", "Pepper and salt", "2 medium onions", "3 stock cubes", "2 tsp thyme", "2 tsp curry powder"],
        instructions: ["Prepare tomato stew.", "Cook chicken with thyme, stock cubes, onions.", "Parboil rice.", "Boil stock and stew.", "Add rice, curry, salt, pepper.", "Cook on low heat until done."],
        image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg"
    },
    {
        id: "2",
        name: "Egusi Soup",
        category: "Soup",
        description: "Thick soup made from melon seeds, paired with fufu.",
        ingredients: ["4½ cups egusi seeds", "2 tbsp red palm oil", "Beef and shaki", "Dry fish", "3 tbsp ground crayfish", "Pepper and salt", "Pumpkin leaves", "3 stock cubes"],
        instructions: ["Soak fish.", "Boil shaki, fish, beef with stock cubes.", "Add crayfish, pepper.", "Add ground egusi, cook 25 min.", "Add palm oil, vegetables, simmer."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "3",
        name: "Akara",
        category: "Snack",
        description: "Bean fritters, popular for breakfast.",
        ingredients: ["Beans (soaked, skinned)", "Onions", "Pepper", "Salt", "Oil"],
        instructions: ["Puree beans with onions, pepper, salt.", "Form balls, deep-fry until golden."],
        image: "https://images.pexels.com/photos/5907898/pexels-photo-5907898.jpeg"
    },
    {
        id: "4",
        name: "Puff Puff",
        category: "Snack",
        description: "Sweet, fluffy deep-fried dough balls.",
        ingredients: ["Flour", "Yeast", "Sugar", "Water", "Salt", "Oil"],
        instructions: ["Mix flour, yeast, sugar, salt, water.", "Let dough rise.", "Deep-fry scoops until golden."],
        image: "https://images.pexels.com/photos/5419307/pexels-photo-5419307.jpeg"
    },
    {
        id: "5",
        name: "Suya",
        category: "Snack",
        description: "Spicy grilled meat skewers.",
        ingredients: ["Beef", "Peanut spice mix (yaji)", "Oil", "Salt"],
        instructions: ["Cut beef into thin slices.", "Coat with yaji and oil.", "Skewer and grill over open flame."],
        image: "https://images.pexels.com/photos/7474249/pexels-photo-7474249.jpeg"
    },
    {
        id: "6",
        name: "Moin Moin",
        category: "Side",
        description: "Steamed bean pudding, often served with rice.",
        ingredients: ["Black-eyed beans", "Onions", "Red bell pepper", "Palm oil", "Salt", "Crayfish"],
        instructions: ["Soak and peel beans.", "Blend with onions, pepper.", "Mix with palm oil, salt, crayfish.", "Pour into molds, steam until set."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "7",
        name: "Ogbono Soup",
        category: "Soup",
        description: "Slimy soup made from ogbono seeds.",
        ingredients: ["Ogbono seeds", "Palm oil", "Beef", "Dry fish", "Pepper", "Vegetables"],
        instructions: ["Grind ogbono seeds.", "Boil meat and fish with seasonings.", "Add ground ogbono, cook until thick.", "Add palm oil, vegetables, simmer."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "8",
        name: "Afang Soup",
        category: "Soup",
        description: "Vegetable soup from the South-South, eaten with fufu.",
        ingredients: ["Afang leaves", "Waterleaf", "Beef", "Dry fish", "Palm oil", "Crayfish", "Pepper"],
        instructions: ["Boil meat and fish with seasonings.", "Add ground afang leaves, waterleaf.", "Add palm oil, crayfish, pepper, simmer."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "9",
        name: "Pounded Yam",
        category: "Side",
        description: "Smooth yam dough served with soups.",
        ingredients: ["Yam", "Water"],
        instructions: ["Peel and boil yam.", "Pound or blend with water until smooth."],
        image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg"
    },
    {
        id: "10",
        name: "Efo Riro",
        category: "Soup",
        description: "Stewed spinach soup with rich flavors.",
        ingredients: ["Spinach", "Palm oil", "Beef", "Fish", "Crayfish", "Pepper", "Stock cubes"],
        instructions: ["Boil meat and fish with stock cubes.", "Add pepper, crayfish.", "Stir in palm oil, spinach, simmer."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "11",
        name: "Banga Soup",
        category: "Soup",
        description: "Palm nut soup from the Niger Delta.",
        ingredients: ["Palm nuts", "Beef", "Dry fish", "Pepper", "Crayfish", "Vegetables"],
        instructions: ["Boil palm nuts, extract juice.", "Cook meat and fish.", "Add palm juice, pepper, crayfish, simmer."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "12",
        name: "Nkwobi",
        category: "Snack",
        description: "Spicy cow foot dish, popular in Igbo cuisine.",
        ingredients: ["Cow foot", "Palm oil", "Ugba", "Pepper", "Onions", "Stock cubes"],
        instructions: ["Cook cow foot until tender.", "Mix with palm oil, ugba, pepper, onions.", "Heat gently, serve."],
        image: "https://images.pexels.com/photos/7474249/pexels-photo-7474249.jpeg"
    },
    {
        id: "13",
        name: "Fried Rice",
        category: "Main",
        description: "Stir-fried rice with vegetables and proteins.",
        ingredients: ["Rice", "Vegetables", "Chicken", "Shrimp", "Soy sauce", "Oil"],
        instructions: ["Parboil rice.", "Stir-fry vegetables, chicken, shrimp.", "Add rice, soy sauce, cook until done."],
        image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg"
    },
    {
        id: "14",
        name: "Ukwa",
        category: "Main",
        description: "African breadfruit porridge.",
        ingredients: ["Ukwa seeds", "Palm oil", "Pepper", "Salt", "Stock cubes"],
        instructions: ["Boil ukwa seeds until soft.", "Add palm oil, pepper, salt, stock cubes.", "Simmer until thickened."],
        image: "https://th.bing.com/th/id/OIP.I6cDzE65zwF56NjHNOGcAQHaGN?w=183&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        id: "15",
        name: "Chin Chin",
        category: "Snack",
        description: "Crispy fried dough snack.",
        ingredients: ["Flour", "Sugar", "Butter", "Milk", "Eggs", "Oil"],
        instructions: ["Mix flour, sugar, butter, milk, eggs into dough.", "Roll out, cut into squares.", "Deep-fry until golden."],
        image: "https://images.pexels.com/photos/5419307/pexels-photo-5419307.jpeg"
    },
    {
        id: "16",
        name: "Dodo",
        category: "Snack",
        description: "Fried ripe plantain slices.",
        ingredients: ["Ripe plantains", "Oil", "Salt"],
        instructions: ["Peel and slice plantains.", "Fry in hot oil until golden.", "Sprinkle with salt."],
        image: "https://images.pexels.com/photos/5907898/pexels-photo-5907898.jpeg"
    },
    {
        id: "17",
        name: "Yam Porridge",
        category: "Main",
        description: "Creamy yam dish with palm oil and spices.",
        ingredients: ["Yam", "Palm oil", "Fish", "Pepper", "Vegetables", "Stock cubes"],
        instructions: ["Peel and cube yam.", "Boil with fish, pepper, stock cubes.", "Add palm oil, vegetables, mash slightly, simmer."],
        image: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg"
    },
    {
        id: "18",
        name: "Okro Soup",
        category: "Soup",
        description: "Slimy okra soup, served with swallows.",
        ingredients: ["Okra", "Palm oil", "Beef", "Fish", "Pepper", "Vegetables"],
        instructions: ["Boil meat and fish.", "Add chopped okra, palm oil, pepper.", "Simmer until thickened."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "19",
        name: "Moi Moi",
        category: "Side",
        description: "Steamed bean cake, often with eggs or fish.",
        ingredients: ["Beans", "Pepper", "Onions", "Palm oil", "Eggs", "Fish"],
        instructions: ["Soak and peel beans.", "Blend with pepper, onions.", "Mix with oil, eggs, fish.", "Steam in molds."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    },
    {
        id: "20",
        name: "Pepper Soup",
        category: "Soup",
        description: "Spicy soup with goat meat or fish.",
        ingredients: ["Goat meat", "Pepper soup spices", "Pepper", "Scent leaves", "Stock cubes"],
        instructions: ["Boil meat with stock cubes.", "Add pepper soup spices, pepper.", "Simmer, add scent leaves."],
        image: "https://images.pexels.com/photos/4210806/pexels-photo-4210806.jpeg"
    }
];

// DOM elements
const recipeContainer = document.getElementById('recipeContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const modal = document.getElementById('recipeModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('closeBtn');

// Display recipes
function displayRecipes(recipeList) {
    recipeContainer.innerHTML = '';
    if (recipeList.length === 0) {
        recipeContainer.innerHTML = '<p>No recipes found.</p>';
        return;
    }
    recipeList.forEach(recipe => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <div>
                <h3>${recipe.name}</h3>
                <p>${recipe.category}</p>
                <button onclick="showDetails('${recipe.id}')">View Recipe</button>
            </div>
        `;
        recipeContainer.appendChild(card);
    });
}

// Initial display
displayRecipes(recipes);

// Search functionality
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = recipes.filter(r => r.name.toLowerCase().includes(query));
    displayRecipes(filtered);
});

// Show recipe details in modal
window.showDetails = function(id) {
    const recipe = recipes.find(r => r.id === id);
    if (recipe) {
        modalContent.innerHTML = `
            <h2>${recipe.name}</h2>
            <p><strong>Category:</strong> ${recipe.category}</p>
            <img src="${recipe.image}" alt="${recipe.name}" style="width:100%;height:120px;object-fit:cover;border-radius:5px;margin-bottom:1rem;">
            <h3>Ingredients:</h3>
            <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
            <h3>Instructions:</h3>
            <ol>${recipe.instructions.map(s => `<li>${s}</li>`).join('')}</ol>
        `;
        modal.style.display = 'block';
    }
};

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', e => {
    if (e.target === modal) modal.style.display = 'none';
});