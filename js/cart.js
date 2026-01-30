function loadCart() {
    let cart = getData("cart");
    let box = document.getElementById("cartItems");
    let total = 0;
    box.innerHTML = "";
  
    cart.forEach(item => {
      total += item.price;
      box.innerHTML += `
        <div class="product-card">
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>
        </div>
      `;
    });
  
    document.getElementById("total").innerText = total;
  }
  
  function clearCart() {
    localStorage.removeItem("cart");
    loadCart();
  }
  