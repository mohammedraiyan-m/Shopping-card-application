import React from "react";
import ShoppingImage from "../assets/shopping-girl.jpg";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="main-box">
        <div className="card-box">
          <div>
            <h1 className="title-name">START SHOPPING</h1>
            <p className="card-para">
              a compelling headline, high-quality visuals, clear navigation with
              product categories, featured products or promotions, and
              information about the brand's value proposition, such as free
              shipping
            </p>

            <div className="button-content">
               <Link to="/shop"><button className="home-btn">Click to Shop</button>
              </Link>
            </div>
          </div>

          <img src={ShoppingImage} alt="" width={600} />
        </div>
      </div>
    </>
  );
}
