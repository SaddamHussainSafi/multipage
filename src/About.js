export default function About() {
  return (
    <div className="container mt-5">
      <h1>About Us</h1>
      <p>We are a company that specializes in building modern web applications using React and Bootstrap.</p>

      {/* Mission Section */}
      <section className="mt-5">
        <h2>Our Mission</h2>
        <p>To deliver high-quality, user-friendly web solutions that empower businesses and individuals to thrive in the digital world.</p>
      </section>

      {/* Team Section */}
      <section className="mt-5">
        <h2>Our Team</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">John Doe</h5>
                <p className="card-text">CEO & Founder</p>
                <p>Experienced in full-stack development.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Jane Smith</h5>
                <p className="card-text">Lead Developer</p>
                <p>Specializes in React and modern frameworks.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Bob Johnson</h5>
                <p className="card-text">UI/UX Designer</p>
                <p>Creates intuitive and beautiful interfaces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="mt-5">
        <h2>Our History</h2>
        <p>Founded in 2020, we started as a small team passionate about web development. Over the years, we've grown to serve clients worldwide, delivering innovative solutions.</p>
      </section>
    </div>
  );
}
