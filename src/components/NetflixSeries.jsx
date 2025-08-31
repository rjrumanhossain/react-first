const NetflixSeries = () => {
  const title = "About Us";
  const des ="Discover and sort IMDb profiles with our robust name search. Whether you're seeking Female Canadian Oscar winners or any other criteria, we've got you covered. Use any field below to start - they're all optional, but do fill at least one for results. When provided with a range, like birth or death dates, using one box is enough: 'min' for older results and 'max' for younger ones. Dive in, experiment, and enjoy the search features! To learn more please visit our help site and FAQs.";

  let age = 14;
  // let canWatch = "Not Available";
  // if(age >= 18) canWatch = "watch Now";

  const canWatch = () => {
    if (age >= 18) return "watch Now";
    return "Learn More";
  };
 

  return (
    <>
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-6">
            <img src="thumbnail.jpeg" width="100%" alt="" />
          </div>
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">
                        <h3 className="text-center">{title}</h3>
                    </div>
                    <div className="card-body">
                        <p>
                        <b>Summary:</b> {des}
                        </p>
                        <button className="btn btn-success"> {canWatch()} </button>
                    </div>
                </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NetflixSeries;

export const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          <div className="container-fluid">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    <img src="vite.svg" alt="" srcset="" />
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Category
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <a className="dropdown-item" href="#">
                        I phone
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        Samsung
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        vivo
                      </a>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Products
                  </a>
                </li>
                
              </ul>
              <form className="d-flex" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button className="btn btn-outline-success" type="submit">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export const Footer = () => {
  return (
    <>
      <footer className="py-5 bg-dark text-white mt-4">
        <div className="container">
          <div className="row">

            <div className="col-6 col-md-3 mb-3">
               <img src="thumbnail.jpeg" width="60px" alt="" />
               <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, id corporis, </p>
            </div>

            <div className="col-6 col-md-3 mb-3">
              <h5>Section</h5>
              <ul className="nav flex-column">
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Home
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Features
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Pricing
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    FAQs
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    About
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h5>Section</h5>
              <ul className="nav flex-column">
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Home
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Features
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Pricing
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    FAQs
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    About
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h5>Section</h5>
              <ul className="nav flex-column">
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Home
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Features
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    Pricing
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    FAQs
                  </a>
                </li>
                <li className="nav-item mb-2">
                  <a href="#" className="nav-link p-0 text-white">
                    About
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-md-5 offset-md-1 mb-3"> </div>
          </div>
        </div>
      </footer>
    </>
  );
};
