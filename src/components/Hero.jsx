// components/Hero.js
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Delicious Food Delivered To Your Doorstep</h1>

        <p>
          Enjoy fresh and tasty meals from your favorite restaurants. Fast
          delivery and amazing offers every day.
        </p>

        <button>Explore Menu</button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
          alt="food"
        />
      </div>
    </section>
  );
}

export default Hero;
