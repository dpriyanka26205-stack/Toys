import { Link } from "react-router-dom"
import { Collapse } from "bootstrap";

import "./Category.css"
import educationaltoys from './assets/educationaltoys.png'
import seasonaltoys from './assets/seasonaltoys.png'
import kidsbook from './assets/kidsbook.png'
import mysterybox from './assets/mysterybox.png'
import fluffytoys from './assets/fluffytoys.png'
import woodentoys from './assets/woodentoys.png'
import noveltytoys from './assets/noveltytoys.png'
import beachtoys from './assets/beachtoys.png'
import outdoortoys from './assets/outdoortoys.png'
import slimeputty from './assets/slimeputty.png'



const toggleNavbar = () => {
  const nav = document.getElementById("nav");
  const bsCollapse = new Collapse(nav, {
    toggle: true,
  });
};

const categories = [
  {
    title: "EDUCATIONAL TOYS",
    img: educationaltoys,
  },
  {
    title: "SEASONAL TOYS",
    img: seasonaltoys,
  },
  {
    title: "KIDS BOOKS",
    img: kidsbook,
  },
  {
    title: "MYSTERY BOXES",
    img: mysterybox,
  },
];

const moreCategories = [
  {
    title: "FLUFFY TOYS",
    img: fluffytoys,
  },
  {
    title: "WOODEN TOYS",
    img: woodentoys,
  },
  {
    title: "NOVELTY TOYS",
    img: noveltytoys,
  },
  {
    title: "BEACH TOYS",
    img: beachtoys,
  },
];

const lastCategories = [
  {
    title: "OUTDOOR TOYS",
    img: outdoortoys,
  },
  {
    title: "SLIME & PUTTY",
    img: slimeputty,
  },
];

const Category = () => {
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

      {/* Categories Section */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4 category-title">CATEGORIES</h2>

        {/* First Row */}
        <div className="row">
          {categories.map((item, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="card category-card text-center">
                <img src={item.img} className="card-img-top" alt={item.title} />
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row */}
        <div className="row">
          {moreCategories.map((item, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="card category-card text-center">
                <img src={item.img} className="card-img-top" alt={item.title} />
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="row justify-content-center">
          {lastCategories.map((item, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="card category-card text-center">
                <img src={item.img} className="card-img-top" alt={item.title} />
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                </div>
              </div>
            </div>
          ))}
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

export default Category;
