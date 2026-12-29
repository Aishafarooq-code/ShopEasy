import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Sneakers", price: 2500, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 2, name: "Handbag", price: 3000, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 3, name: "Sunglasses", price: 1500, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
    { id: 4, name: "Jacket", price: 3500, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" }
  ];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);

  function addToCart(product) {
    const oldItem = cart.find((item) => item.id === product.id);

    if (oldItem) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function changeQuantity(id, number) {
    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + number }
        : item
    ).filter((item) => item.quantity > 0));
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  const searchedProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  const cartCount = cart.reduce((sum, item) =>
    sum + item.quantity, 0
  );

  return (
    <div>
      <header className="header">
        <h1 className="logo">🛍️ ShopEasy</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="header-right">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setShowCart(!showCart)}>
            🛒 Cart ({cartCount})
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div>
          <h2>Shop Smart,<br />Live Better!</h2>
          <p>Get your favorite products at best prices.</p>
          <a href="#products" className="shop-button">Shop Now</a>
        </div>
        <div className="hero-picture">🛍️</div>
      </section>

      <section className="products-section" id="products">
        <h2>Our Products</h2>

        <div className="product-list">
          {searchedProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Rs. {product.price}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {searchedProducts.length === 0 && <p>No products found.</p>}
      </section>

      {showCart && (
        <div className="cart-box">
          <div className="cart-title">
            <h2>Your Cart</h2>
            <button className="close-button" onClick={() => setShowCart(false)}>×</button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>Rs. {item.price}</p>
                    <div className="quantity">
                      <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>
                    <button className="remove" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              <h3 className="total">Total: Rs. {total}</h3>
              <button className="checkout">Checkout</button>
            </div>
          )}
        </div>
      )}

      <section className="about" id="about">
        <h2>Welcome to ShopEasy</h2>
        <p>Find simple and stylish products for your everyday life.</p>
      </section>

      <footer id="contact">
        <h2>ShopEasy</h2>
        <p>Thank you for visiting our website! ❤️</p>
        <p>Home | Products | Contact</p>
        <small>© 2026 ShopEasy. All Rights Reserved.</small>
      </footer>
    </div>
  );
}

export default App;
