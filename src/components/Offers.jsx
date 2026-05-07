// components/Offers.js
function Offers() {
  return (
    <section className="offers">
      <h2>Special Offers</h2>

      <div className="offer-container">
        <div className="offer-card">
          <h3>50% OFF</h3>
          <p>On First Order</p>
        </div>

        <div className="offer-card">
          <h3>Free Delivery</h3>
          <p>For Orders Above ₹499</p>
        </div>

        <div className="offer-card">
          <h3>Combo Deals</h3>
          <p>Buy 1 Get 1 Free</p>
        </div>
      </div>
    </section>
  );
}

export default Offers;
