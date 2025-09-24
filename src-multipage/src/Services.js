export default function Services() {
  return (
    <div className="container mt-5">
      <h1>Our Services</h1>
      <p>We offer a wide range of services to help you build and scale your digital presence.</p>

      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Web Development</h5>
              <p className="card-text">Custom web applications built with modern technologies like React, Node.js, and more. We ensure responsive, scalable, and secure solutions.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Mobile App Development</h5>
              <p className="card-text">Native and cross-platform mobile apps for iOS and Android. We use frameworks like React Native for efficient development.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Cloud Solutions</h5>
              <p className="card-text">Deploy and manage your applications on cloud platforms like AWS, Azure, or Google Cloud. We provide scalable and cost-effective solutions.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">UI/UX Design</h5>
              <p className="card-text">User-centered design services to create intuitive and engaging interfaces. We focus on usability, accessibility, and aesthetics.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
