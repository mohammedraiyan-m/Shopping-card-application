import React from "react";

export default function Cart({ cart, increment, decrement, removeItem }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal;

  return (
    <>
      <h2 className="cartTitle">Your Cart</h2>
      {cart.lengh === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-size">
              <img src={item.image} alt="" width={80} />

              <div>
                <div className="cartItemName">
                  <span className="productTitle">{item.title}</span>{" "}
                  <span>
                    - ${item.price} x {item.qty}{" "}
                  </span>
                </div>
                <div className="cartButtons">
                  <button
                    className="cartButton"
                    onClick={() => decrement(item.id)}
                  >
                    -
                  </button>

                  <button
                    className="cartButton"
                    onClick={() => increment(item.id)}
                  >
                    +
                  </button>
                  <button
                    className="cartButton"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          <hr />
          <div className="billBox">
            <p className="total">Total : ${total}</p>
          </div>
        </div>
      )}
    </>
  );
}
