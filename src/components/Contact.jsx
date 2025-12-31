import React from 'react'

function Contact() {
  return (
    <div>
      <section className="contact" id="contact">
  <div className="container contact-content">

    <h2 className="contact-title">
      Have a Question in Mind?
      <br />
      Let Us Help You
    </h2>

    <form className="contact-form">
      <input
        type="email"
        placeholder="yourmail@gmail.com"
        required
      />
      <button type="submit" className="btn">
        Submit
      </button>
    </form>

  </div>
</section>
    </div>
  )
}

export default Contact

