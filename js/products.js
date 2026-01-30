function loadProducts() {
    const box = document.getElementById("productsGrid");
    box.innerHTML = "";
  
    productsData.forEach(p => {
      box.innerHTML += `
        <div class="product-card">
          <img src="${p.image}">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      `;
    });
  }
  
  function addToCart(id) {
    let cart = getData("cart");
    const product = productsData.find(p => p.id === id);
    cart.push(product);
    setData("cart", cart);
    alert("Added to cart");
  }
  
  loadProducts();
  