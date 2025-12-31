function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <p style={{color : "#F4980D" , fontSize: "25px" , fontWeight: "700" ,fontStyle:"Bold", marginBottom: "5px"}}>Testimonial</p>

        <h2 className="section-title">What They Are Saying</h2>

        <p className="section-desc">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt  <br/>
magna non et elit. Dolor  turpis molestie dui <br/>
magnis facilisis at fringilla quam.
        </p>

        <div className="testimonial-card">
          <img src="/images/Ellipse 1.png" alt="user" />

          <p className="testimonial-text">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt <br/>
magna non et elit. Dolor  turpis molestie dui<br/>
magnis facilisis at fringilla quam.
          </p>

          <div className="stars">
             <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>

          <h4 className="testimonial-name">John Doe</h4>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
