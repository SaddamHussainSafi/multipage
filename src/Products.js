export default function Products() {
  return (
    <div className="container mt-5">
      <h1>Products</h1>
      <p>We offer a variety of products designed to accelerate your development process and enhance your projects.</p>

      <div className="row mt-4">
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">React Components</h5>
              <p className="card-text">Reusable and customizable React components to speed up your UI development.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Bootstrap Templates</h5>
              <p className="card-text">Pre-built Bootstrap templates for various use cases, fully responsive and easy to customize.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Full-stack Solutions</h5>
              <p className="card-text">Complete full-stack project templates including frontend and backend integration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
