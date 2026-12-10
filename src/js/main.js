
document.addEventListener("DOMContentLoaded", () => {
    const foodSearch = document.getElementById("foodSearch");
    const clearSearch = document.getElementById("clearSearch");
    const emptyClearSearch = document.getElementById("emptyClearSearch");
    const foodGrid = document.getElementById("foodGrid");
    const foodCardTemplate = document.getElementById("foodCardTemplate");
    const emptyState = document.getElementById("emptyState");
    const categoryButtons = document.querySelectorAll(".category-btn");

    const foodItems = [
        {
            name: "Chapman",
            description: "A refreshing fruity drink.",
            category: "drinks",
            image: "chapman.jpg",
            price: 6500
        },

        {
            name: "Chocolate Cake",
            description: "A delicious chocolate dessert.",
            category: "desserts",
            image: "chocolate-cake.jpg",
            price: 5500
        },

        {
            name: "Fried Chicken",
            description: "Crispy and tasty fried chicken.",
            category: "chicken",
            image: "fried-chicken.jpg",
            price: 7000
        },

        {
            name: "Grilled Chicken",
            description: "Juicy and flavourful grilled chicken.",
            category: "chicken",
            image: "grilled-chicken.jpg",
            price: 8500
        },

        {
            name: "Jollof Rice",
            description: "A delicious Nigerian rice dish.",
            category: "rice",
            image: "jollof-rice.jpg",
            price: 4500
        },

        {
            name: "Shawarma",
            description: "A tasty wrap filled with delicious ingredients.",
            category: "snacks",
            image: "shawarma.jpg",
            price: 5000
        }
        
    ];

    let activeCategory = "all";

    function displayFood(items) {
        foodGrid.replaceChildren();

        items.forEach((food) => {
            const foodCard = foodCardTemplate.content.cloneNode(true);

            foodCard.querySelector(".food-image").src = `assets/images/${food.image}`;
            foodCard.querySelector(".food-image").alt = food.name;
            foodCard.querySelector(".food-name").textContent = food.name;
            foodCard.querySelector(".food-description").textContent = food.description;
            foodCard.querySelector(".food-price").textContent =
              `₦${Number(food.price).toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
              })}`;

            foodGrid.appendChild(foodCard);
        });

        emptyState.hidden = items.length > 0;
    }

    function filterFood() {
        const searchText = foodSearch.value.toLowerCase().trim();

        const filteredFood = foodItems.filter((food) => {
            const matchesSearch =
                food.name.toLowerCase().includes(searchText) ||
                food.description.toLowerCase().includes(searchText) ||
                food.category.toLowerCase().includes(searchText);

            const matchesCategory =
                activeCategory === "all" || food.category === activeCategory;

            return matchesSearch && matchesCategory;
        });

        displayFood(filteredFood);
    }

    function resetSearch() {
        foodSearch.value = "";
        activeCategory = "all";

        categoryButtons.forEach((button) => {
            button.classList.toggle("active", button.dataset.category === "all");
        });

        filterFood();
    }

    foodSearch.addEventListener("input", filterFood);

    clearSearch.addEventListener("click", resetSearch);
    emptyClearSearch.addEventListener("click", resetSearch);

    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category;

            categoryButtons.forEach((categoryButton) => {
                categoryButton.classList.remove("active");
            });

            button.classList.add("active");
            filterFood();
        });
    });

    displayFood(foodItems);
});
