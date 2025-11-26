import React, { useState, useEffect } from "react";
import { fetchProducts } from "../api/Products";

export default function Shopping({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <>
      <h2 className="titleProducts">Products</h2>
      <div className="shopping-main">
        {products.map((product) => (
          <div key={product.id} className="cart-display">
            <div className="cartImageBox">
              <img src={product.image} alt={product.title} width={100} />
            </div>
            <h3 className="cartItemName">{product.title}</h3>
            <p className="cartPara">{product.description}</p>
            <p>${product.price}</p>
            <div>
              <button className="addCartBtn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
