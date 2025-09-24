export default function Contact() {
  return (
    <div className="container mt-5">
      <h1>Contact Us</h1>
      <p>Get in touch with us for any inquiries or support.</p>

      <div className="row">
        <div className="col-md-6">
          <h3>Contact Information</h3>
          <p><strong>Email:</strong> support@myapp.com</p>
          <p><strong>Phone:</strong> +1 (123) 456-7890</p>
          <p><strong>Address:</strong> 123 Main St, Anytown, USA</p>
          <h4>Follow Us</h4>
          <ul className="list-inline">
            <li className="list-inline-item"><a href="#">Facebook</a></li>
            <li className="list-inline-item"><a href="#">Twitter</a></li>
            <li className="list-inline-item"><a href="#">LinkedIn</a></li>
          </ul>
        </div>
        <div className="col-md-6">
          <h3>Send a Message</h3>
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input type="text" className="form-control" id="name" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}
