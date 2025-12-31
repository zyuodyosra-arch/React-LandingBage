function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Column 1 */}
        <div className="footer-col">
          <h3 className="footer-logo">FOODIE</h3>

          <div className="footer-social">
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-linkedin-in"></i>
            <i className="fa-brands fa-youtube"></i>
            <i className="fa-brands fa-facebook-f"></i>
          </div>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <p>Quality</p>
          <p>Help</p>
          <p>Share</p>
          <p>Careers</p>
          <p>Work</p>
          <p>Testimonials</p>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <p>244-5333-7783</p>
          <p>hello@food.com</p>
          <p>press@food.com</p>
          <p>contact@food.com</p>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
