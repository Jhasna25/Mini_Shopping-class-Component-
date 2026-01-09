import React from "react";
import "./App.css";

class ShoppingCartClass extends React.Component {
  state = {
    prices: { Apple: 10, Banana: 5, Mango: 20 },
    cart: {
      Apple: 0,
      Banana: 0,
      Mango: 0
    }
  };

  addItem = (item) => {
    this.setState({
      cart: {
        ...this.state.cart,
        [item]: this.state.cart[item] + 1
      }
    });
  };

  removeItem = (item) => {
    if (this.state.cart[item] > 0) {
      this.setState({
        cart: {
          ...this.state.cart,
          [item]: this.state.cart[item] - 1
        }
      });
    }
  };

  render() {
    const { cart, prices } = this.state;

    const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
    const totalPrice = Object.keys(cart).reduce(
      (total, item) => total + cart[item] * prices[item],
      0
    );

    return (
      <div className="cart-container">
        <h2>Mini Shopping Cart (Class)</h2>

        {Object.keys(cart).map((item) => (
          <div className="cart-item" key={item}>
            <strong>{item}</strong>
            <span>₹{prices[item]}</span>

            <div className="cart-buttons">
              <button onClick={() => this.addItem(item)}>+</button>
              <button onClick={() => this.removeItem(item)}>-</button>
            </div>

            <span className="cart-qty">Qty: {cart[item]}</span>
          </div>
        ))}

        <div className="cart-summary">
          <p>Total Items: {totalItems}</p>
          <p>Total Price: ₹{totalPrice}</p>
        </div>
      </div>
    );
  }
}

export default ShoppingCartClass;