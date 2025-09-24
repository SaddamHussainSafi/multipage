import { Link } from "react-router-dom";

export default function Notfound() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-1">404</h1>
      <h2>Page Not Found</h2>
      <p className="lead">Oops! The page you are looking for does not exist.</p>
      <p>Here are some helpful links:</p>
      <div className="mt-4">
        <Link to="/" className="btn btn-primary me-2">Home</Link>
        <Link to="/about" className="btn btn-secondary me-2">About</Link>
        <Link to="/services" className="btn btn-secondary me-2">Services</Link>
        <Link to="/contact" className="btn btn-secondary">Contact</Link>
      </div>
    </div>
  );
}
