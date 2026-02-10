let allProducts = [];

async function init() {
  const container = document.getElementById("productContainer");
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filter-btn");

  try {
    const response = await fetch("products.json");
    allProducts = await response.json();
    render(allProducts);
  } catch (e) {
    container.innerHTML = "Error loading products.";
  }

  searchInput.addEventListener("input", function (e) {
    const term = e.target.value.toLowerCase();
    const filtered = [];

    for (let i = 0; i < allProducts.length; i++) {
      if (allProducts[i].name.toLowerCase().includes(term)) {
        filtered.push(allProducts[i]);
      }
    }

    render(filtered);
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelector(".filter-btn.active").classList.remove("active");

      btn.classList.add("active");

      const cat = btn.dataset.category;
      const filtered = [];

      if (cat === "all") {
        render(allProducts);
        return;
      }

      for (let i = 0; i < allProducts.length; i++) {
        if (allProducts[i].category === cat) {
          filtered.push(allProducts[i]);
        }
      }

      render(filtered);
    });
  });
}

function render(items) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  for (let i = 0; i < items.length; i++) {
    const p = items[i];

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="image-placeholder">
        <span class="tag">${p.category}</span>
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="info">
        <h4>${p.name}</h4>
        <p class="rating">⭐ ${p.rating} (${p.reviews})</p>
        <p class="price">$${p.price.toFixed(2)}</p>
        <div class="buttons">
          <button class="add-cart">Add to Cart</button>
          <button class="buy-now">Buy Now</button>
        </div>
      </div>
    `;

    container.appendChild(card);
  }
}

init();
