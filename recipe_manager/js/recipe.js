const recipes = [

    {
        id: 1,
        name: "Chocolate Chip Cookies",
        image: "images/chocolate chip cookies.jpg",
        servings: 4,
        prepTime: 15,
        cookTime: 12,
        difficulty: "Easy",

        ingredients: [
            { quantity: 2, unit: "cups", name: "flour" },
            { quantity: 1, unit: "cup", name: "sugar" },
            { quantity: 0.5, unit: "cup", name: "butter" },
            { quantity: 1, unit: "cup", name: "chocolate chips" },
            { quantity: 1, unit: "tsp", name: "vanilla extract" },

        ],

        instructions: [
            "Preheat oven to 350 degrees.",
            "Mix the flour, sugar and butter together.",
            "Add chocolate chips and vanilla extract.",
            "Place spoonfuls of dough onto a baking sheet.",
            "Bake for 12 minutes or until golden brown."
        ]

    },

    {
        id: 2,
        name: "Fluffy Pancakes",
        image: "images/pancakes.jpg",
        servings: 4,
        prepTime: 10,
        cookTime: 15,
        difficulty: "Easy",

        ingredients: [
            { quantity: 2, unit: "cups", name: "flour" },
            { quantity: 2, unit: "tbsp", name: "sugar" },
            { quantity: 1, unit: "tbsp", name: "baking powder" },
            { quantity: 1, unit: "cup", name: "milk" },
            { quantity: 1, unit: "large", name: "egg" },

        ],

        instructions: [
            "Combine the flour, sugar and baking powder.",
            "Add milk and egg. Stir until combined.",
            "Heat a lightly greased skillet.",
            "Pour pancake batter into the skillet.",
            "Cook until bubbles appear, then flip and cook the other side."
        ]
    },

    {
        id: 3,
        name: "Creamy Pasta",
        image: "images/pasta.jpg",
        servings: 4,
        prepTime: 10,
        cookTime: 20,
        difficulty: "Medium",

        ingredients: [
            { quantity: 2, unit: "lb", name: "pasta" },
            { quantity: 2, unit: "cups", name: "heavy cream" },
            { quantity: 1, unit: "cup", name: "parmesan cheese" },
            { quantity: 2, unit: "tbsp", name: "butter" },
            { quantity: 2, unit: "cloves", name: "garlic" },

        ],

        instructions: [
            "Cook pasta accordiing to package directions.",
            "Melt butter in a large skillet.",
            "Add garlic and cook until fragrant.",
            "Stir in heavy cream and parmesan cheese.",
            "Add cooked pasta and mix until coated."
        ]
    }
];