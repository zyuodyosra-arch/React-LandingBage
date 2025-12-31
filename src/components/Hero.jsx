function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">

        <div className="hero-text">
          <h1>
            Your Favourite Food <br />
            Delivered Hot & Fresh
          </h1>

          <p>
            Healthy switcher chefs do all the prep work, like peeling,
            chopping & marinating, so you can cook a fresh meal.
          </p>

          <div className="hero-actions">
            <button className="btn">Order Now <i className="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>

        <div className="hero-image">
          <img src="/images/hero-food.png" alt="Food" />
        </div>

      </div>
    </section>
  );
}

export default Hero;
