import { Link } from "react-router-dom"
import { Collapse } from "bootstrap";
import "./Blog.css"
import blogimage1 from './assets/blogimage1.png'
import blogimage2 from './assets/blogimage2.png'
import blogimage3 from './assets/blogimage3.png'
import blogimage4 from './assets/blogimage4.png'
import blogimage5 from './assets/blogimage5.png'
import blogimage6 from './assets/blogimage6.png'
import blogimage7 from './assets/blogimage7.png'
import blogimage8 from './assets/blogimage8.png'
import blogimage9 from './assets/blogimage9.png'



const toggleNavbar = () => {
  const nav = document.getElementById("nav");
  const bsCollapse = new Collapse(nav, {
    toggle: true,
  });
};

const Blog = () => {
  const blogs = [
    {
      id: 1,
      image: blogimage1,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    {
      id: 2,
      image: blogimage2,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    {
      id: 3,
      image: blogimage3,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },

    
    {
      id: 4,
      image: blogimage4,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    {
      id: 5,
      image: blogimage5,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    {
      id: 6,
      image: blogimage6,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    
    {
      id: 7,
      image: blogimage7,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    {
      id: 8,
      image: blogimage8,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
    {
      id: 9,
      image: blogimage9,
      date: "08/04/2025",
      title: "Updates On Educational Toys",
      desc: "Welcome to our Educational toys section, where we share expert advice...",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger px-4">
        <a className="navbar-brand fw-bold" href="#">
          K STUFFS
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNavbar}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <div className="mx-auto w-50">
            <input
              className="form-control rounded-pill"
              placeholder="Search for toys..."
            />
          </div>

          <div className="d-flex gap-3 mt-3 mt-lg-0 align-items-center">
            <button className="btn btn-light rounded-pill fw-bold">
              WHOLESALE DEALS
            </button>
            <Link to="/cart">
              <i className="bi bi-cart text-white fs-4"></i>
            </Link>
            <Link to="/login">
              <i className="bi bi-person text-white fs-4"></i>
            </Link>
          </div>
        </div>
      </nav>

      {/* Menu */}
      <div className="bg-danger text-center py-2">
        <Link to="/" className="text-white mx-3 fw-bold text-decoration-none">
          HOME
        </Link>
        <Link to="/Category" className="text-white mx-3 fw-bold text-decoration-none">
          CATEGORIES
        </Link>
        <Link to="/Bestseller" className="text-white mx-3 fw-bold text-decoration-none">
          BEST SELLER
        </Link>
        <Link to="/Blog" className="text-white mx-3 fw-bold text-decoration-none">
          BLOG
        </Link>
      </div>

      {/* Blog Section */}
      <div className="py-5" style={{ backgroundColor: "#f3f3f3" }}>
        <h2 className="text-center mb-5 fw-bold" style={{ color: "#6f42c1" }}>
          Blogs
        </h2>

        <div className="container">
          {/* 🔥 g-4 important for spacing */}
          <div className="row g-4">
            {blogs.map((blog) => (
              <div className="col-md-4" key={blog.id}>
                <div className="card border-0 shadow rounded-4 h-100 blog-card">
                  <img
                    src={blog.image}
                    className="card-img-top rounded-top-4"
                    alt="blog"
                    style={{ height: "220px", objectFit: "cover" }}
                  />

                  <div className="card-body">
                    <p className="text-muted small mb-1">{blog.date}</p>

                    <h5 className="fw-bold">{blog.title}</h5>

                    <p className="text-muted">{blog.desc}</p>

                    <button className="btn btn-danger rounded-pill px-4">
                      Read Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Info Section */}
      <div className="container my-5">
        <div className="row text-center bg-light p-4 rounded-4">
          <div className="col-md-3">
            <div
              className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "70px", height: "70px" }}
            >
              <i className="bi bi-truck fs-4"></i>
            </div>
            <h6 className="fw-bold text-danger">DELIVERY</h6>
            <p>
              Delivered within <br /> 2 to 3 days
            </p>
          </div>

          <div className="col-md-3">
            <div
              className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "70px", height: "70px" }}
            >
              <i className="bi bi-credit-card fs-4"></i>
            </div>
            <h6 className="fw-bold text-danger">PAYMENT</h6>
            <p>
              Secured <br /> payment
            </p>
          </div>

          <div className="col-md-3">
            <div
              className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "70px", height: "70px" }}
            >
              <i className="bi bi-telephone fs-4"></i>
            </div>
            <h6 className="fw-bold text-danger">CONTACT</h6>
            <p>
              90000 91245 <br /> 91427 84571
            </p>
          </div>

          <div className="col-md-3">
            <div
              className="bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "70px", height: "70px" }}
            >
              <i className="bi bi-geo-alt fs-4"></i>
            </div>
            <h6 className="fw-bold text-danger">LOCATION</h6>
            <p>
              Salem, <br /> Tamilnadu
            </p>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-danger text-white pt-5 pb-3">
        <div className="container">
          <div className="row text-center text-md-start">
            {/* Left */}
            <div className="col-md-4 mb-4 text-center">
              <h1 className="fw-bold">K</h1>
              <small>STUFFS</small>
              <p className="mt-3">
                We are a leading toy store <br />
                brings exciting goods <br />
                all over the country.
              </p>
            </div>

            {/* Middle */}
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">NAVIGATE</h5>
              <p className="mb-1">Privacy Policy</p>
              <p className="mb-1">Terms & Conditions</p>
              <p className="mb-1">How to Order</p>
              <p className="mb-1">About Us</p>
            </div>

            {/* Right */}
            <div className="col-md-4 mb-4">
              <h5 className="fw-bold">K-STUFFS</h5>
              <p className="mb-1">Reg: T2154875GST154</p>
              <p className="mb-1">TIN: 120122457845</p>
              <p className="mb-1">Phone: +91 90000 91010</p>
              <p className="mb-1">Email: kstuffs@gmail.com</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="text-center my-3">
            <i className="bi bi-twitter mx-2 fs-5"></i>
            <i className="bi bi-facebook mx-2 fs-5"></i>
            <i className="bi bi-instagram mx-2 fs-5"></i>
            <i className="bi bi-youtube mx-2 fs-5"></i>
            <i className="bi bi-linkedin mx-2 fs-5"></i>
            <i className="bi bi-tiktok mx-2 fs-5"></i>
          </div>

          {/* Copyright */}
          <div className="text-center mt-3">
            <p className="mb-0 fw-bold">Copyrights 2022© Kids Stuff Ltd</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Blog;
