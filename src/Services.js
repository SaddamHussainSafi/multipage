export default function Services() {
  return (
    <div className="container py-5" style={{marginTop: '80px'}}>
      <h1 className="text-center mb-5">Our Services</h1>
      <div className="row justify-content-center">
        <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
          <div className="card" style={{width: '18rem'}}>
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" className="card-img-top" alt="Web Design" />
            <div className="card-body">
              <h5 className="card-title">Web Design</h5>
              <p className="card-text">Create stunning, modern websites that captivate your audience and deliver exceptional user experiences with our professional web design services.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
          <div className="card" style={{width: '18rem'}}>
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80" className="card-img-top" alt="Development" />
            <div className="card-body">
              <h5 className="card-title">Development</h5>
              <p className="card-text">Build robust, scalable web applications using the latest technologies and best practices to ensure your digital presence is future-ready.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
          <div className="card" style={{width: '18rem'}}>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" className="card-img-top" alt="Digital Marketing" />
            <div className="card-body">
              <h5 className="card-title">Digital Marketing</h5>
              <p className="card-text">Boost your online visibility and reach your target audience with our comprehensive digital marketing strategies and proven techniques.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
