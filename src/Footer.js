export default function Footer() {
  return (
    <footer className="footer text-white py-5 mt-auto" style={{
      backgroundColor: '#1a1a1a',
      marginTop: 'auto',
      width: '100%'
    }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <h5>Services</h5>
            <ul className="list-unstyled">
              <li><a href="#services" className="text-light text-decoration-none">Web Design</a></li>
              <li><a href="#services" className="text-light text-decoration-none">Development</a></li>
              <li><a href="#services" className="text-light text-decoration-none">Digital Marketing</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Consulting</a></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <h5>Company</h5>
            <ul className="list-unstyled">
              <li><a href="/about" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
              <li><a href="/faq" className="text-light text-decoration-none">FAQ</a></li>
              <li><a href="/products" className="text-light text-decoration-none">Products</a></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-12 mb-4">
            <h5>About</h5>
            <p>We create beautiful, responsive websites and digital experiences that help businesses grow and succeed in the modern digital landscape.</p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-light"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-light"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="text-light"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
      </div>
      <div style={{
        backgroundColor: '#2d2d2d',
        width: '100%',
        position: 'relative',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '20px 0',
        marginTop: '40px'
      }}>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center">
                <p className="mb-0">© 2024 Saddam Hussain Safi. All rights reserved. | Designed with modern web technologies.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
