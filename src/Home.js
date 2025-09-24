import img1 from './1.jpg';
import img2 from './2.jpg';
import img3 from './3.jpg';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section id="hero" className="hero-section" style={{
        background: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="display-3 fw-bold mb-4">Welcome to Saddam Hussain Safi's Portfolio</h1>
              <p className="lead mb-4">Discover modern web design with responsive layouts, beautiful interfaces, and cutting-edge technology. Experience the perfect blend of functionality and aesthetics.</p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a href="#services" className="btn btn-primary btn-lg px-4">Our Services</a>
                <a href="/contact" className="btn btn-outline-light btn-lg px-4">Get Started</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-5" style={{marginTop: '80px'}}>
        <div className="container">
          <h1 className="text-center mb-5">Our Services</h1>
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4 d-flex justify-content-center">
              <div className="card services-card">
                <img src={img1} className="card-img-top" alt="Web Design" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body text-left">
                  <h5 className="card-title">Web Design</h5>
                  <p className="card-text">Create stunning, modern websites that captivate your audience and deliver exceptional user experiences with our professional web design services.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4 d-flex justify-content-center">
              <div className="card services-card">
                <img src={img2} className="card-img-top" alt="Development" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body text-left">
                  <h5 className="card-title">Development</h5>
                  <p className="card-text">Build robust, scalable web applications using the latest technologies and best practices to ensure your digital presence is future-ready.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4 d-flex justify-content-center">
              <div className="card services-card">
                <img src={img3} className="card-img-top" alt="Digital Marketing" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body text-left">
                  <h5 className="card-title">Digital Marketing</h5>
                  <p className="card-text">Boost your online visibility and reach your target audience with our comprehensive digital marketing strategies and proven techniques.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
