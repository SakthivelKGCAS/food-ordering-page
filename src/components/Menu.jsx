// components/Menu.js
function Menu() {
  const foods = [
    {
      id: 1,
      name: "Cheese Burger",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Italian Pizza",
      price: 349,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Chicken Pasta",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Chocolate Cake",
      price: 179,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <section className="menu">
      <h2>Popular Dishes</h2>

      <div className="food-container">
        {foods.map((food) => (
          <div className="food-card" key={food.id}>
            <img src={food.image} alt={food.name} />

            <div className="food-content">
              <h3>{food.name}</h3>
              <p>Tasty and delicious food for your cravings.</p>

              <div className="price-section">
                <span>₹{food.price}</span>
                <button>Add Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
