if (document.getElementById("recipeCards")) {

    //Keep track of the currently selected recipe
    let currentRecipe = null;

    //Get recipes saved by visitors
    const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];

    //Combine original recipes with saved recipes
    const allRecipes = [...recipes, ...savedRecipes];

    //Get the HTML elements we need

    const recipeCards = document.getElementById("recipeCards");
    const recipeName = document.getElementById("recipeName");
    const recipeImage = document.getElementById("recipeImage");
    const recipeInfo = document.getElementById("recipeInfo");
    const servingSize = document.getElementById("servingSize");

    const ingredientButton = document.getElementById("ingredientButton");
    const ingredientSection = document.getElementById("ingredientSection");
    const ingredientList = document.getElementById("ingredientList");

    const instructionButton = document.getElementById("instructionButton");
    const instructionSection = document.getElementById("instructionSection");
    const instructionList = document.getElementById("instructionList");

    const searchRecipe = document.getElementById("searchRecipe");

    //Display all available recipe cards
    function displayRecipes(recipeArray) {

        recipeCards.innerHTML = "";

        recipeArray.forEach(function (recipe) {

            const card = document.createElement("div");

            card.className = "recipe-card";

            const image = document.createElement("img");
            image.src = recipe.image;
            image.alt = recipe.name;

            const heading = document.createElement("h3");
            heading.textContent = recipe.name;

            const description = document.createElement("p");
            description.textContent = recipe.difficulty;

            card.appendChild(image);
            card.appendChild(heading);
            card.appendChild(description);

            //Select recipe when customer clicks the card
            card.addEventListener("click", function () {
                selectedRecipe(recipe.id);
            });

            recipeCards.appendChild(card);
        })
    }

    //Display the selected recipe
    function selectedRecipe(recipeId) {
        currentRecipe = allRecipes.find(function (recipe) {
            return recipe.id === recipeId
        });

        if (!currentRecipe) {
            return;
        }

        //Display recipe heading and image
        recipeName.textContent = currentRecipe.name;

        recipeImage.src = currentRecipe.image;
        recipeImage.alt = currentRecipe.name;

        recipeInfo.textContent =
            "Preparation: " + currentRecipe.prepTime + "minutes | " +
            "Cooking: " + currentRecipe.cookTime + "minutes | " +
            "Difficulty: " + currentRecipe.difficulty;

        //Reset serving size to original quantity
        servingSize.value = "1";

        //Close ingredient and instruction sections
        ingredientSection.hidden = true;
        instructionSection.hidden = true;

        ingredientButton.textContent = "Show Ingredients";
        instructionButton.textContent = "Show Instructions";

        //Display ingredients and instructions
        displayIngredients();
        displayInstructions();
    }

    //Calculate and display ingredient quantities
    function displayIngredients() {

        if (!currentRecipe) {
            return;
        }

        ingredientList.innerHTML = "";

        const multiplier = Number(servingSize.value);

        currentRecipe.ingredients.forEach(function (ingredient) {

            const newQuantity = ingredient.quantity * multiplier;

            const listItem = document.createElement("li")

            listItem.textContent = newQuantity + " " + ingredient.unit + " " + ingredient.name;

            ingredientList.appendChild(listItem);


        })
    }

    //Display cooking instructions
    function displayInstructions() {

        if (!currentRecipe) {
            return;
        }

        instructionList.innerHTML = "";

        currentRecipe.instructions.forEach(function (instruction) {

            const listItem = document.createElement("li");

            listItem.textContent = instruction;

            instructionList.appendChild(listItem);
        });
    }

    //Change ingredient quantities when servings change
    servingSize.addEventListener("change", function () {

        displayIngredients();

        const newServings = currentRecipe.servings * Number(servingSize.value);

        recipeInfo.textContent =
            "Servings: " + newServings + " | " +
            "Preparation: " + currentRecipe.prepTime + "minutes | " +
            "Cooking:" + currentRecipe.cookTime + "minutes | " +
            "Difficulty: " + currentRecipe.difficulty;
    });

    //Show and hide ingredients
    ingredientButton.addEventListener("click", function () {
        ingredientSection.hidden = !ingredientSection.hidden;

        if (ingredientSection.hidden) {
            ingredientButton.textContent = "Show Ingredients";
        } else {
            ingredientButton.textContent = "Hide Ingredients";
        }
    });

    //Show and hide instructions
    instructionButton.addEventListener("click", function () {

        instructionSection.hidden = !instructionSection.hidden;

        if (instructionSection.hidden) {
            instructionButton.textContent = "Show Instructions";
        } else {
            instructionButton.textContent = "Hide Instructions";
        }
    });

    //Search recipes by name
    searchRecipe.addEventListener("input", function () {

        const searchText = searchRecipe.value.toLowerCase();

        const filteredRecipes = allRecipes.filter(function (recipe) {

            return recipe.name.toLowerCase().includes(searchText);
        });

        displayRecipes(filteredRecipes);
    });

    //Load recipes when homepage opens
    displayRecipes(allRecipes);

    //Automatically display the first recipe
    if (allRecipes.length > 0) {
        selectedRecipe(allRecipes[0].id);

    };
};