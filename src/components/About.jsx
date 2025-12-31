function About() {
  return (
    <section className="about" id="about">
      <div className="container about-content">

        <div className="about-image">
         <img src="/images/about-food.png" alt="Healthy food" />
        </div>

        <div className="about-text">
          <span className="about-tag">About</span>
           <h2>
        Food Is An Important <br />
        Part Of A Balanced<br /> Diet
      </h2>
                <p>
       Lorem ipsum dolor sit amet consectetur. Non tincidunt 
magna non et elit. Dolor  turpis molestie dui
magnis facilisis at fringilla quam.
      </p>
      <br/>
            <p>
       Non tincidunt magna non et elit. Dolor turpis molestie 
dui magnis facilisis at fringilla quam.
      </p>


          <div className="about-actions">
            <button className="btn">Learn More</button>

            <button className="watch-btn">
              <span className="play">▶</span>
              Watch Video
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
