const menuGrid = document.getElementById('menuGrid');
const addItemBtn = document.getElementById('addItem');
const searchField = document.getElementById('searchField');
const categoryFilter = document.getElementById('categoryFilter');

// Default Menu
const defaultMenu = [
    {
        id: 1,
        imageUrl: "./FoodImage/Butter Paneer.jpg",
        name: "Butter Panner",
        category: "veg",
        price: "150",
        description: "Fresh panner with butter from DDC"
    },
    {
        id: 2,
        imageUrl: "./FoodImage/Chicken MoMo.jpg",
        name: "Chicken Mo:Mo",
        category: "nonveg",
        price: "180",
        description: "Steamed and juicy Mo:Mo"
    }
];

// Load from Local Storage
let menuItems = JSON.parse(localStorage.getItem("menuItems"));

if (!menuItems) {
    menuItems = defaultMenu;
    localStorage.setItem("menuItems", JSON.stringify(menuItems));
}

// Save to Local Storage
function saveMenu() {
    localStorage.setItem("menuItems", JSON.stringify(menuItems));
}

// Render Menu
function renderMenu(items) {
    menuGrid.innerHTML = '';

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">

            <div class="card-info">

                <div class="header">
                    <span>${item.name}</span>

                    <span class="${item.category === 'veg' ? 'veg-tag' : 'nonveg-tag'}">
                        ${item.category === 'veg' ? 'Veg' : 'Non-Veg'}
                    </span>

                </div>

                <p>Rs. ${item.price}</p>

                <p style="font-size:0.9rem;color:#555;">
                    ${item.description}
                </p>

            </div>

            <div class="card-buttons">
                <button class="toggle-btn" data-id="${item.id}">
                    Toggle
                </button>

                <button class="delete-btn" data-id="${item.id}">
                    Delete
                </button>
            </div>
        `;

        menuGrid.appendChild(card);
    });
}

// Toggle & Delete
menuGrid.addEventListener('click', (e) => {

    // Toggle
    if (e.target.classList.contains('toggle-btn')) {

        const id = Number(e.target.dataset.id);

        const item = menuItems.find(i => i.id === id);

        if (item) {

            item.category =
                item.category === "veg"
                ? "nonveg"
                : "veg";

            saveMenu();

            filterMenu();
        }
    }

    // Delete
    if (e.target.classList.contains('delete-btn')) {

        const id = Number(e.target.dataset.id);

        menuItems = menuItems.filter(item => item.id !== id);

        saveMenu();

        filterMenu();
    }

});

// Add Item
addItemBtn.addEventListener('click', () => {

    const imageUrl =
        document.getElementById('imageUrl').value.trim();

    const name =
        document.getElementById('foodName').value.trim();

    const categoryInput =
        document.getElementById('category').value.trim();

    const foodType =
        document.getElementById('n-veg').value;

    const price =
        document.getElementById('price').value.trim();

    const description =
        document.getElementById('description').value.trim();

    if (!name || !price) {

        alert("Food Name and Price are required!");

        return;
    }

    const newItem = {

        id: Date.now(),

        imageUrl:
            imageUrl ||
            "https://via.placeholder.com/300x200?text=No+Image",

        name: name,

        category: foodType,

        price: price,

        description:
            description ||
            "No description provided."
    };

    menuItems.unshift(newItem);

    saveMenu();

    filterMenu();

    // Clear Form
    document.getElementById('imageUrl').value = '';
    document.getElementById('foodName').value = '';
    document.getElementById('category').value = '';
    document.getElementById('price').value = '';
    document.getElementById('description').value = '';

});

// Search & Filter
function filterMenu() {

    const searchTerm =
        searchField.value.toLowerCase().trim();

    const selectedCat =
        categoryFilter.value;

    const filtered = menuItems.filter(item => {

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCat === "all" ||
            item.category === selectedCat;

        return matchesSearch && matchesCategory;

    });

    renderMenu(filtered);

}

searchField.addEventListener("input", filterMenu);

categoryFilter.addEventListener("change", filterMenu);

// Initial Render
renderMenu(menuItems);