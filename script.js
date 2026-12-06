// SINDH DHARTI STORE
// Product Guide System

const products = [
  {
    name: "Wireless Keyboard & Mouse",
    category: "technology",
    icon: "⌨️",
    description: "Learn about keyboard layouts, wireless connections, battery life and compatibility."
  },
  {
    name: "Laptop Backpack",
    category: "school",
    icon: "🎒",
    description: "Compare laptop protection, storage pockets, material and comfort."
  },
  {
    name: "Computer Science Book",
    category: "books",
    icon: "📘",
    description: "Explore beginner computer science books and learning resources."
  },
  {
    name: "USB Flash Drive",
    category: "technology",
    icon: "💾",
    description: "Understand storage capacity, USB types and transfer speeds."
  },
  {
    name: "Study Desk Lamp",
    category: "home",
    icon: "💡",
    description: "Compare brightness, adjustable settings and power options."
  },
  {
    name: "School Stationery Set",
    category: "school",
    icon: "✏️",
    description: "Explore useful stationery for students and school work."
  },
  {
    name: "Wireless Headphones",
    category: "technology",
    icon: "🎧",
    description: "Compare comfort, connection, battery and sound features."
  },
  {
    name: "Educational Books Collection",
    category: "books",
    icon: "📚",
    description: "Find learning resources for students and beginners."
  },
  {
    name: "Home Storage Organizer",
    category: "home",
    icon: "🗄️",
    description: "Explore practical storage and organization solutions."
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const productCount = document.getElementById("productCount");

let selectedCategory = "all";

function displayProducts() {

  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(product => {

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  filteredProducts.forEach(product => {

    const card = document.createElement("article");
    card.className = "product-card";

    const icon = document.createElement("div");
    icon.className = "product-icon";
    icon.textContent = product.icon;

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const note = document.createElement("span");
    note.className = "product-note";
    note.textContent = "Check the seller for current price and availability.";

    const link = document.createElement("span");
    link.className = "product-link disabled";
    link.textContent = "Affiliate link coming soon";

    card.append(
      icon,
      category,
      title,
      description,
      note,
      link
    );

    productGrid.appendChild(card);
  });

  productCount.textContent =
    filteredProducts.length + " Guides";

  emptyMessage.hidden = filteredProducts.length !== 0;
}

// Category buttons

const categoryButtons =
  document.querySelectorAll(".category");

categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    document.querySelector(".category.active")
      ?.classList.remove("active");

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    displayProducts();
  });
});

// Search

searchInput.addEventListener("input", displayProducts);

document.getElementById("searchBtn")
  .addEventListener("click", displayProducts);

// Start website

displayProducts();

console.log("Sindh Dharti Store is running!");