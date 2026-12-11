const foodItems = [
    {
        id: 1,
        name: "Chicken Adobo Rice",
        stall: "Nanay's Food Corner",
        category: "Rice meals",
        price: 65,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
        description: "A classic Filipino chicken adobo served with a generous portion of steamed rice.",
        hours: "7:00 AM – 5:00 PM",
        menu: "Chicken Adobo – ₱65 · Pork Adobo – ₱70 · Extra Rice – ₱12",
        location: "Near the campus gate"
    },
    {
        id: 2,
        name: "Pancit Canton",
        stall: "Quick Bites Stall",
        category: "Noodles",
        price: 40,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80",
        description: "Savory stir-fried noodles with vegetables and a little citrus on the side.",
        hours: "8:00 AM – 4:30 PM",
        menu: "Regular – ₱40 · With Egg – ₱50 · Special – ₱65",
        location: "Student food court"
    },
    {
        id: 3,
        name: "Cheesy Pizza Slice",
        stall: "Campus Snack Hub",
        category: "Snacks",
        price: 45,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
        description: "A freshly warmed pizza slice with tomato sauce and melted cheese.",
        hours: "9:00 AM – 6:00 PM",
        menu: "Cheese – ₱45 · Hawaiian – ₱50 · Pepperoni – ₱55",
        location: "Beside the library"
    },
    {
        id: 4,
        name: "Iced Milk Tea",
        stall: "Sip & Chill",
        category: "Drinks",
        price: 39,
        image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=900&q=80",
        description: "A cool and creamy milk tea for a refreshing break between classes.",
        hours: "8:00 AM – 6:00 PM",
        menu: "Classic – ₱39 · Wintermelon – ₱45 · Chocolate – ₱49",
        location: "Student food court"
    },
    {
        id: 5,
        name: "Porksilog",
        stall: "Tita's Breakfast Meals",
        category: "Rice meals",
        price: 75,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
        description: "Filipino-style pork, garlic rice, and a fried egg served on one plate.",
        hours: "6:30 AM – 2:00 PM",
        menu: "Tapsilog – ₱75 · Porksilog – ₱75 · Hotsilog – ₱60",
        location: "Near the main walkway"
    },
    {
        id: 6,
        name: "Banana Turon",
        stall: "Merienda Corner",
        category: "Desserts",
        price: 15,
        image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?auto=format&fit=crop&w=900&q=80",
        description: "Crispy fried banana wrapped in a thin pastry with a sweet caramel coating.",
        hours: "10:00 AM – 4:00 PM",
        menu: "Classic Turon – ₱15 · Turon with Langka – ₱20",
        location: "Near the campus gate"
    },
    {
        id: 7,
        name: "Siomai Rice",
        stall: "Quick Bites Stall",
        category: "Rice meals",
        price: 50,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",
        description: "Steamed siomai served with rice, soy sauce, and calamansi.",
        hours: "8:00 AM – 4:30 PM",
        menu: "4 pcs Siomai Rice – ₱50 · 6 pcs Siomai Rice – ₱65",
        location: "Student food court"
    },
    {
        id: 8,
        name: "Fresh Fruit Shake",
        stall: "Sip & Chill",
        category: "Drinks",
        price: 55,
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=80",
        description: "A refreshing blended fruit drink, perfect for a warm afternoon.",
        hours: "8:00 AM – 6:00 PM",
        menu: "Mango – ₱55 · Banana – ₱45 · Watermelon – ₱50",
        location: "Student food court"
    },
    {
        id: 9,
        name: "Loaded Nachos",
        stall: "Campus Snack Hub",
        category: "Snacks",
        price: 85,
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80",
        description: "Crunchy nachos topped with cheese sauce and savory toppings.",
        hours: "9:00 AM – 6:00 PM",
        menu: "Cheese Nachos – ₱85 · Loaded Nachos – ₱110",
        location: "Beside the library"
    }
];

const $ = (selector) => document.querySelector(selector);

const foodGrid = $("#foodGrid");
const favoritesGrid = $("#favoritesGrid");

let activeCategory = "all";
let activeItemId = null;

let favorites = JSON.parse(
    localStorage.getItem("campusBitesFavorites") || "[]"
);

// CHECK IF FOOD IS ALREADY FAVORITED

function isFavorite(id) {
    return favorites.includes(id);
}

// SAVE FAVORITES TO LOCAL STORAGE

function saveFavorites() {
    localStorage.setItem(
        "campusBitesFavorites",
        JSON.stringify(favorites)
    );
}

// CREATE FOOD CARD

function foodCard(item) {
    return `
        <article class="food-card">

            <div class="food-card-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                >

                <span class="food-card-category">
                    ${item.category}
                </span>

                <button
                    class="heart-button ${isFavorite(item.id) ? "saved" : ""}"
                    data-favorite="${item.id}"
                    aria-label="Toggle favorite"
                >
                    ${isFavorite(item.id) ? "♥" : "♡"}
                </button>

            </div>

            <div class="food-card-body">

                <div class="food-card-top">

                    <div>
                        <h3>${item.name}</h3>
                        <div class="stall-name">${item.stall}</div>
                    </div>

                    <strong class="food-price">
                        ₱${item.price}
                    </strong>

                </div>

                <p class="food-description">
                    ${item.description}
                </p>

                <div class="food-card-bottom">

                    <span class="food-hours">
                        ◷ ${item.hours}
                    </span>

                    <button
                        class="details-button"
                        data-details="${item.id}"
                    >
                        View Details ↗
                    </button>

                </div>

            </div>

        </article>
    `;
}

// SEARCH AND FILTER FOOD

function filteredItems() {

    const query = ($("#searchInput")?.value || "")
        .trim()
        .toLowerCase();

    const category = $("#categoryFilter")?.value || "all";
    const price = $("#priceFilter")?.value || "all";

    return foodItems.filter(item => {

        const matchesQuery =
            !query ||
            [
                item.name,
                item.stall,
                item.category,
                item.description
            ].some(value => value.toLowerCase().includes(query));

        const matchesCategory =
            (category === "all" || item.category === category) &&
            (activeCategory === "all" || item.category === activeCategory);

        let matchesPrice = true;

        if (price !== "all") {

            const [min, max] = price.split("-").map(Number);

            matchesPrice =
                item.price >= min &&
                item.price <= max;
        }

        return matchesQuery && matchesCategory && matchesPrice;
    });
}
// DISPLAY FOOD ITEMS

function renderFood() {

    if (!foodGrid) return;

    const items = filteredItems();

    foodGrid.innerHTML = items.map(foodCard).join("");

    $("#resultCount").textContent =
        `${items.length} ${items.length === 1 ? "food option" : "food options"}`;

    $("#emptyState").classList.toggle(
        "hidden",
        items.length !== 0
    );

    foodGrid.classList.toggle(
        "hidden",
        items.length === 0
    );

    document.querySelectorAll(".chip").forEach(chip => {

        chip.classList.toggle(
            "active",
            chip.dataset.category === activeCategory
        );

    });

    renderFavorites();
}

// DISPLAY FAVORITES

function renderFavorites() {

    if (!favoritesGrid) return;

    const saved = foodItems.filter(item => isFavorite(item.id));

    favoritesGrid.innerHTML = saved.map(foodCard).join("");

    $("#favoritesEmpty").classList.toggle(
        "hidden",
        saved.length > 0
    );

    $("#favoriteTotal").textContent = `${saved.length} saved`;

    $("#navFavoriteCount").textContent = saved.length;
}

// ADD OR REMOVE FAVORITES

function toggleFavorite(id) {

    if (isFavorite(id)) {

        favorites = favorites.filter(value => value !== id);

    } else {

        favorites = [...favorites, id];

    }

    saveFavorites();

    renderFood();

    if (activeItemId === id) {
        updateModalFavorite();
    }
}

// OPEN FOOD DETAILS

function openDetails(id) {

    const item = foodItems.find(food => food.id === id);

    if (!item) return;

    activeItemId = id;

    $("#modalImage").src = item.image;
    $("#modalImage").alt = item.name;

    $("#modalCategory").textContent = item.category;
    $("#modalTitle").textContent = item.name;
    $("#modalDescription").textContent = item.description;
    $("#modalPrice").textContent = `₱${item.price}`;

    $("#modalStall").textContent =
        `${item.stall} · ${item.location}`;

    $("#modalHours").textContent = item.hours;
    $("#modalMenu").textContent = item.menu;

    updateModalFavorite();

    $("#foodModal").classList.remove("hidden");

    document.body.classList.add("no-scroll");

    $("#modalClose").focus();
}

// UPDATE MODAL FAVORITE BUTTON

function updateModalFavorite() {

    const saved = isFavorite(activeItemId);

    $("#modalFavorite").textContent = saved
        ? "♥ Saved to Favorites"
        : "♡ Add to Favorites";

    $("#modalFavorite").classList.toggle(
        "is-saved",
        saved
    );
}

// CLOSE FOOD DETAILS

function closeDetails() {

    $("#foodModal")?.classList.add("hidden");

    document.body.classList.remove("no-scroll");
}

// APP PAGE FUNCTIONS

if (foodGrid) {

    renderFood();

    // SEARCH INPUT

    $("#searchInput").addEventListener(
        "input",
        renderFood
    );

    // CATEGORY FILTER

    $("#categoryFilter").addEventListener("change", () => {

        activeCategory = "all";

        renderFood();

    });

    // PRICE FILTER

    $("#priceFilter").addEventListener(
        "change",
        renderFood
    );

    // CATEGORY BUTTONS

    $("#categoryChips").addEventListener("click", event => {

        const chip = event.target.closest("[data-category]");

        if (!chip) return;

        activeCategory = chip.dataset.category;

        $("#categoryFilter").value = "all";

        renderFood();

    });

    // CLEAR FILTERS

    $("#clearFilters").addEventListener(
        "click",
        clearFilters
    );

    $("#emptyClear").addEventListener(
        "click",
        clearFilters
    );

    function clearFilters() {

        $("#searchInput").value = "";
        $("#categoryFilter").value = "all";
        $("#priceFilter").value = "all";

        activeCategory = "all";

        renderFood();
    }

    // FOOD CARD BUTTONS

    document.addEventListener("click", event => {

        const favoriteButton =
            event.target.closest("[data-favorite]");

        const detailsButton =
            event.target.closest("[data-details]");

        if (favoriteButton) {

            toggleFavorite(
                Number(favoriteButton.dataset.favorite)
            );

        }

        if (detailsButton) {

            openDetails(
                Number(detailsButton.dataset.details)
            );

        }

    });

    // MODAL CLOSE BUTTON

    $("#modalClose").addEventListener(
        "click",
        closeDetails
    );

    // CLOSE MODAL BY CLICKING OUTSIDE

    $("#foodModal").addEventListener("click", event => {

        if (event.target.id === "foodModal") {
            closeDetails();
        }

    });

    // FAVORITE BUTTON INSIDE MODAL

    $("#modalFavorite").addEventListener("click", () => {

        toggleFavorite(activeItemId);

    });

    // ESCAPE KEY AND SEARCH SHORTCUT

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeDetails();
        }

        if (
            (event.metaKey || event.ctrlKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            $("#searchInput").focus();

        }

    });

    // FAVORITES NAVIGATION

    $("#favoritesNav").addEventListener("click", () => {

        setTimeout(() => {

            $("#favorites").scrollIntoView({
                behavior: "smooth"
            });

        }, 0);

    });

}

// DARK MODE

const themeToggle = $("#themeToggle");

if (localStorage.getItem("campusBitesTheme") === "dark") {

    document.body.classList.add("dark");

}

function updateThemeButton() {

    if (themeToggle) {

        themeToggle.textContent =
            document.body.classList.contains("dark")
                ? "☀"
                : "☾";

    }

}

updateThemeButton();

themeToggle?.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "campusBitesTheme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );

    updateThemeButton();

});

// MOBILE NAVIGATION

const menuToggle = $("#menuToggle");

menuToggle?.addEventListener("click", () => {

    $(".main-nav")?.classList.toggle("open");

});

document.querySelectorAll(".main-nav a").forEach(link => {

    link.addEventListener("click", () => {

        $(".main-nav")?.classList.remove("open");

    });

});