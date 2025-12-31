function Work() {
  return (
    <section className="work-section" id="work">
      <div className="container">
         <p style={{color : "#F4980D" , fontSize: "25px" , fontWeight: "700" ,fontStyle:"Bold"}}>Work</p>

        <h2 className="work-title">How It Works</h2>
        <p className="work-desc">
              Lorem ipsum dolor sit amet consectetur. Non tincidunt 
magna non et elit. Dolor  turpis molestie dui
magnis facilisis at fringilla quam.
        </p>

        <div className="work-cards">

          <div className="work-card">
            <i className="fas fa-utensils"></i>
            <h3>Pick Meals</h3>
            <p>
             Lorem ipsum dolor sit amet consectetur. Maecenas orci et sagittis duis elementum interdum facilisi bibendum.
            </p>
          </div>

          <div className="work-card">
             <i className="fa-solid fa-hand-pointer"></i>
            <h3>Choose How Often</h3>
            <p>
             Lorem ipsum dolor sit amet consectetur. Maecenas orci et
            </p>
          </div>

          <div className="work-card">
             <i className="fa-solid fa-truck-arrow-right"></i>
            <h3>Fast Deliveries </h3>
            <p>
             Lorem ipsum dolor sit amet consectetur. Maecenas orci etlorem ipsum.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Work;
