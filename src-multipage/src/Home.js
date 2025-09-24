export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-light py-5">
        <div className="container text-center">
          <h1 className="display-4">Welcome to MyApp</h1>
          <p className="lead">Building modern web applications with React and Bootstrap.</p>
          <a href="#features" className="btn btn-primary btn-lg">Learn More</a>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="container mt-5">
        <h2 className="text-center mb-4">Our Features</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Responsive Design</h5>
                <p className="card-text">Our apps work seamlessly on all devices.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Fast Performance</h5>
                <p className="card-text">Optimized for speed and efficiency.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">User-Friendly</h5>
                <p className="card-text">Intuitive interfaces for better user experience.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-primary text-white py-5 mt-5">
        <div className="container text-center">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today to build your next project.</p>
          <a href="/contact" className="btn btn-light btn-lg">Contact Us</a>
        </div>
      </div>
    </div>
  );
}
