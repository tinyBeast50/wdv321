//Get the form elements
const recipeForm = document.getElementById("recipeForm");
const newIngredients = document.getElementById("newIngredients");
const addingIngredientButton = document.getElementById("addIngredientButton");
const formMessage = document.getElementById("formMessage");

//Add another ingredient input
addingIngredientButton.addEventListener("click", function () {

    const ingredientRow = document.createElement("div");

    ingredientRow.className = "ingredient-input";

    //Create ingredient input fields
    const nameInput = document.createElement("input");

    nameInput.type = "text";
    nameInput.className = "ingredient-name";
    nameInput.placeholder = "ingredient-name";
    nameInput.required = true;


    const amountInput = document.createElement("input");
    amountInput.type = "number";
    amountInput.className = "ingredient-amount";
    amountInput.placeholder = "Amount";
    amountInput.min = "0.01";
    amountInput.step = "any";
    amountInput.required = true;

    const unitInput = document.createElement("input");

    unitInput.type = "text";
    unitInput.className = "ingredient-unit";
    unitInput.placeholder = "Unit (cups, pounds, etc.)";

    //Add Inputs to ingredient row
    ingredientRow.appendChild(nameInput);
    ingredientRow.appendChild(amountInput);
    ingredientRow.appendChild(unitInput);

    newIngredients.appendChild(ingredientRow);

});


//Save a new recipe
recipeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    //Get recipe information
    const name = document.getElementById("newRecipeName").value.trim();

    const image = document.getElementById("newRecipeImage").value.trim();

    const servings = Number(document.getElementById("newRecipeServings").value);

    const description = document.getElementById("newRecipeDescription").value.trim();

    const instructionsText = document.getElementById("newRecipeInstructions").value;


    //Get ingredient information
    const ingredientRows = document.querySelectorAll(".ingredient-input");

    const ingredients = [];

    ingredientRows.forEach(function (row) {

        const ingredientName = row.querySelector(".ingredient-name").value.trim();

        const ingredientAmount = Number(row.querySelector(".ingredient-amount").value);

        const ingredientUnit = row.querySelector(".ingredient-unit").value.trim();

        ingredients.push({
            quantity: ingredientAmount,
            unit: ingredientUnit,
            name: ingredientName
        })
    })

    //Convert instructions into an array
    const instructions = instructionsText.split("\n").map(function (instruction) {
        return instruction.trim();
    })

        .filter(function (instruction) {
            return instruction !== "";
        })

    //Create the new recipe
    const newRecipe = {
        id: Date.now(),
        name: name,
        image: image || "images/default-recipe.jpg",
        servings: servings,
        prepTime: 0,
        cookTime: 0,
        difficulty: "Not rated",
        description: description,
        ingredients: ingredients,
        instructions: instructions
    };

    //Get previously saved recipes
    let savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];

    //Add the new recipe
    savedRecipes.push(newRecipe);

    //Save recipes in localStorage
    localStorage.setItem("userRecipes", JSON.stringify(savedRecipes));

    //Display success Message
    formMessage.textContent = "Your recipe has been saved successfully!";

    //Clear the form
    recipeForm.reset();

    //Remove extra ingredient rows
    const allRows = newIngredients.querySelectorAll(".ingredient-input");

    allRows.forEach(function (row, index) {

        if (index > 0) {
            row.remove();

        }
    });
});