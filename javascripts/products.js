function renderStars(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<i class="bi bi-star${i <= rating ? "-fill" : ""}"></i>`;
  }
  return html;
}

function addProduct(container, product) {
  container.innerHTML += `
    <div class="col">
      <a href="#" class="product-card">
        <div class="product-card-img">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-card-body">
          <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-price">${product.price}</div>
          </div>
          <div class="product-extra">
            <div class="product-stars">${renderStars(product.rating)}</div>
            <span class="select-btn"><i class="bi bi-wrench"></i> Select options</span>
          </div>
        </div>
      </a>
    </div>
  `;
}

async function loadProducts(selector, url, limit, tag) {
  const container = document.querySelector(selector);

  if (!container) return;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error("Could not load");
      return;
    }

    const products = await res.json();
    const list = limit ? products.slice(0, limit) : products;
    list.forEach(product => {if(product.color == tag || product.category == tag || tag == 0)addProduct(container, product);});
  } catch (error) {
    console.error("Fetch failed", error);
  }
}