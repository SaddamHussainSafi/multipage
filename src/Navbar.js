import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">Saddam Hussain Safi</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><a className="nav-link" href="#hero">Hero Section</a></li>
            <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
          </ul>
          <button className="btn btn-outline-light" data-bs-toggle="modal" data-bs-target="#copyrightModal">Copyright</button>
        </div>
      </div>

      {/* Modal for Copyright */}
      <div className="modal fade" id="copyrightModal" tabIndex="-1" aria-labelledby="copyrightModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="copyrightModalLabel">Copyright Information</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              © 2024 Saddam Hussain Safi. All rights reserved. | Designed with modern web technologies.
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
