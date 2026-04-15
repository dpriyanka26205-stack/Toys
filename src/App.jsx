import { Link } from "react-router-dom";
import { Collapse } from "bootstrap";

import lego from './assets/lego.png'
import barbie from './assets/barbie.png'
import fisher from './assets/fisher .png'
import hasbro from './assets/hasbro.png'
import hotwheels from './assets/hotwheels.png'
import play from './assets/playmobil.png'
import nerf from './assets/nerf.png'
import melissa from './assets/melissa.png'
import reg6 from './assets/reg6.png'
import educationaltoys from './assets/educationaltoys.png'
import seasonaltoys from './assets/seasonaltoys.png'
import kidsbook from './assets/kidsbook.png'
import mysterybox from './assets/mysterybox.png'
import regnewarrivals1 from './assets/regnewarrivals1.png'
import regnewarrivals2 from './assets/regnewarrivals2.png'
import regnewarrivals3 from './assets/regnewarrivals3.png'
import regnewarrivalimage from './assets/regnewarrivalimage.png'
import regbestsellerimage from './assets/regbestsellerimage.png'
import regbestseller1 from './assets/regbestseller1.png'
import regbestseller2 from './assets/regbestseller2.png'
import regbestseller3 from './assets/regbestseller3.png'
import regfluffyimage from './assets/regfluffyimage.png'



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
    title: "WOODEN TOYS",
    img: kidsbook,
  },
  {
    title: "MYSTERY BOXES",
    img: mysterybox,
  },
];


// Products
const products = [

  
  {
    title: "Coloring Books",
    img: regnewarrivals1,
    oldPrice: "₹1520",
    newPrice: "₹1200",
  },
  {
    title: "Mini Space Slime",
    img: regnewarrivals2,
    oldPrice: "₹580",
    newPrice: "₹320",
  },
  {
    title: "Squishy Balls",
    img: regnewarrivals3,
    oldPrice: "₹1520",
    newPrice: "₹1200",
  },
];


const App = ({ cart, setCart }) => {
  const addToCart = (item) => {
  const exist = cart.find((p) => p.title === item.title);

  const priceValue = item.newPrice
    ? Number(item.newPrice.replace("₹", ""))
    : Number(item.now.replace("₹", ""));

  if (exist) {
    const updated = cart.map((p) =>
      p.title === item.title ? { ...p, qty: p.qty + 1 } : p
    );
    setCart(updated);
  } else {
    setCart([
      ...cart,
      {
        ...item,
        price: priceValue,
        qty: 1,
      },
    ]);
  }
};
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

          <div className="d-flex gap-3 mt-3 mt-lg-0">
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

      {/* Hero */}
      <div
        className="d-flex justify-content-center align-items-center text-center"
        style={{
          backgroundImage: `url(${reg6})`,
          height: "400px",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white p-4 rounded shadow">
          <h1 className="fw-bold">
            Wholesale Toys & Top Brands <br /> At One Stop
          </h1>
          <h5>KIDS LOVE FOR LESS!</h5>
          <button className="btn btn-primary mt-2 rounded-pill">
            VIEW MORE
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="container my-5">
        <h4 className="text-center mb-4 text-danger fw-bold">OUR CATEGORIES</h4>

        <div className="row">
          {categories.map((item, i) => (
            <div className="col-md-3 text-center mb-4" key={i}>
              <img
                src={item.img}
                alt={item.title}
                className="img-fluid rounded-4"
                style={{
                  height: "220px",
                  objectFit: "cover",
                  border: "2px solid #e91e63",
                }}
              />
              <h6 className="mt-2 fw-bold">{item.title}</h6>
            </div>
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div className="container my-5">
        <div className="text-center mb-4">
          <button className="btn btn-outline-danger rounded-pill px-4">
            VIEW ALL
          </button>
        </div>

        <div className="row">
          {/* Left Banner */}
          <div className="col-md-3 mb-4">
            <div
              className="text-white d-flex flex-column justify-content-center p-4 rounded-4"
              style={{
                height: "340px",
                backgroundImage: `url(${regnewarrivalimage})`,
                backgroundSize: "cover",
              }}
            >
              
            </div>
          </div>

          {/* Products */}
          {products.map((item, i) => (
            <div className="col-md-3 mb-4" key={i}>
              <div className="card h-100 text-center border-danger rounded-4">
                <img
                  src={item.img}
                  alt={item.title}
                  className="card-img-top p-3"
                  style={{ height: "200px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h6 className="fw-bold">{item.title}</h6>

                  <p>
                    <span className="text-muted text-decoration-line-through">
                      {item.oldPrice}
                    </span>{" "}
                    <span className="fw-bold">{item.newPrice}</span>
                  </p>

                  <button
                    className="btn btn-danger"
                    onClick={() => addToCart(item)}
                  >
                    ADD TO BASKET
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Best Sellers Section */}
          <div className="container my-5">
            <div className="row align-items-center">
              {/* Left Banner */}
              <div className="col-md-3 mb-4">
                <div
                  className="d-flex flex-column justify-content-center p-4 rounded-4"
                  style={{
                    height: "340px",
                    backgroundImage: `url(${regbestsellerimage})`,
                    backgroundSize: "cover",
                    color: "#5a3e00",
                  }}
                >
                  
                  
                </div>
              </div>

              {/* Products */}
              {[
                {
                  title: "Crayon Stacker",
                  img: regbestseller1,
                  old: "₹1520",
                  now: "₹1400",
                },
                {
                  title: "Christmas Book",
                  img: regbestseller2,
                  old: "₹580",
                  now: "₹400",
                },
                {
                  title: "Mini Stickers",
                  img: regbestseller3,
                  old: "₹1100",
                  now: "₹751",
                },
              ].map((item, i) => (
                <div className="col-md-3 mb-4" key={i}>
                  <div className="card h-100 text-center border-danger rounded-4">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="card-img-top p-3"
                      style={{ height: "200px", objectFit: "cover" }}
                    />

                    <div className="card-body">
                      <h6 className="fw-bold">{item.title}</h6>

                      <p>
                        <span className="text-muted text-decoration-line-through">
                          MRP: {item.old}
                        </span>{" "}
                        <span className="fw-bold">NOW {item.now}</span>
                      </p>

                      <button
                    className="btn btn-danger"
                    onClick={() => addToCart(item)}
                  >
                    ADD TO BASKET
                  </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Banner Section */}
              <div
                className="d-flex align-items-center justify-content-center text-center text-white"
                style={{
                  height: "400px",
                  backgroundImage: `url(${regfluffyimage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative",
                }}
              >
                {/* Overlay */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                ></div>

                {/* Content */}
                <div style={{ position: "relative", zIndex: 1 }}>
                  <h2 className="fw-bold">
                    THE COOLEST TOY STORE THAT HAS FLUFFY & <br />
                    SLUSHY TOYS IN THE CITY!
                  </h2>

                  <p className="mt-3 fs-5">
                    Grab yours until it goes out of stock
                  </p>

                  <button className="btn btn-light rounded-pill px-4 mt-3 fw-bold">
                    VIEW ALL
                  </button>
                </div>
              </div>
            </div>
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

      {/* Popular Brands */}
      <div className="container my-5 text-center">
        <div className="d-flex align-items-center justify-content-center mb-4">
          <hr className="w-25" />
          <button className="btn btn-outline-danger rounded-pill mx-3">
            POPULAR BRANDS
          </button>
          <hr className="w-25" />
        </div>

        <div className="d-flex flex-wrap justify-content-center align-items-center gap-5">
          <img
            src={melissa}
            alt="Melissa & Doug"
            style={{ height: "60px" }}
          />

          <img src={lego}
            alt="Lego"
            style={{ height: "60px" }}
          />

          <img
            src={nerf}
            alt="Nerf"
            style={{ height: "60px" }}
          />

          <img
            src={hasbro}
            alt="Hasbro"
            style={{ height: "60px" }}
          />

          <img
            src={barbie}
            alt="Barbie"
            style={{ height: "60px" }}
          />
        </div>
      </div>

      {/* Extra Brands Row */}
      <div className="container text-center my-4">
        <div className="d-flex justify-content-center align-items-center gap-5 flex-wrap">
          <img
            src={hotwheels}
            alt="Hot Wheels"
            style={{ height: "60px" }}
          />

          <img
            src={play}
            alt="Playmobil"
            style={{ height: "60px" }}
          />

          <img
            src={fisher}
            alt="Fisher Price"
            style={{ height: "60px" }}
          />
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

export default App;
