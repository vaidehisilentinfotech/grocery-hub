function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.qty;
    });
  
    let confirmOrder = confirm(
      "Your total amount is ₹" + total + "\n\nDo you want to place this order?"
    );
  
    if (confirmOrder) {
      alert("🎉 Order placed successfully!\n\nThank you for shopping with GroceryHub.");
  
      // Clear cart after checkout
      localStorage.removeItem("cart");
  
      // Redirect to products page (or home page)
      window.location.href = "products.html";
    }
  }
  