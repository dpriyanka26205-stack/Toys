import { Link } from "react-router-dom";
import { Collapse } from "bootstrap";
import bestseller1 from './assets/bestseller1.png'
import bestseller2 from './assets/bestseller2.png'
import bestseller3 from './assets/bestseller3.png'
import bestseller4 from './assets/bestseller4.png'
import bestseller5 from './assets/bestseller5.png'
import bestseller6 from './assets/bestseller6.png'
import bestseller7 from './assets/bestseller7.png'
import bestseller8 from './assets/bestseller8.png'
import bestseller9 from './assets/bestseller9.png'




const toggleNavbar = () => {
  const nav = document.getElementById("nav");
  const bsCollapse = new Collapse(nav, {
    toggle: true,
  });
};

const products = [
  {
    id: 1,
    title: "Color Book",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller1,
  },
  {
    id: 2,
    title: "Mini Space Slimes",
    newPrice: "₹320",
    oldPrice: "₹580",
    img: bestseller2,
  },
  {
    id: 3,
    title: "Squishy ",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller3,
  },
  {
    id: 4,
    title: "Coloring Book",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller4,
  },
  {
    id: 5,
    title: "Mini Space Slime",
    newPrice: "₹320",
    oldPrice: "₹580",
    img: bestseller5,
  },
  {
    id: 6,
    title: "Squishy Balls",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller6,
  },
  {
    id: 7,
    title: "Squishy Ba",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller7,
  },
  {
    id: 8,
    title: "Squishy Bal",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller8,
  },
  {
    id: 9,
    title: "Squishy Ball",
    newPrice: "₹1200",
    oldPrice: "₹1520",
    img: bestseller9,
  },
];

const Bestseller = ({ cart, setCart }) => {
  const addToCart = (item) => {
    const exist = cart.find((p) => p.id === item.id);

    const priceValue = Number(item.newPrice.replace("₹", ""));

    if (exist) {
      const updated = cart.map((p) =>
        p.id === item.id ? { ...p, qty: p.qty + 1 } : p,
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
        <Link
          to="/Category"
          className="text-white mx-3 fw-bold text-decoration-none"
        >
          CATEGORIES
        </Link>
        <Link
          to="/Bestseller"
          className="text-white mx-3 fw-bold text-decoration-none"
        >
          BEST SELLER
        </Link>
        <Link
          to="/Blog"
          className="text-white mx-3 fw-bold text-decoration-none"
        >
          BLOG
        </Link>
      </div>

      <div className="container-fluid mt-4">
        <div className="row">
          {/* LEFT SIDE - PRODUCTS */}
          <div className="col-md-9">
            <h3 className="text-danger text-center mb-3">Best Seller!</h3>

            <div className="row">
              {products.map((item) => (
                <div className="col-md-4 mb-4" key={item.id}>
                  <div className="card text-center p-3 shadow-sm">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="img-fluid mb-2"
                    />

                    <h5>{item.title}</h5>

                    <p>
                      <span className="text-muted text-decoration-line-through">
                        ₹ {item.oldPrice}
                      </span>{" "}
                      <strong>{item.newPrice}</strong>
                    </p>

                    <button
                      className="btn btn-danger"
                      onClick={() => addToCart(item)}
                    >
                      ADD TO BASKET
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - FILTER */}
          <div className="col-md-3 border-start">
            <h4>Filter</h4>

            {/* PRICE */}
            <div className="mb-4">
              <h6>Filter by Price</h6>
              <input type="range" className="form-range" />
            </div>

            {/* BRANDS */}
            <div className="mb-4">
              <h6>Filter by Brands</h6>
              {[
                "LEGO",
                "Barbie",
                "Hasbro",
                "Mattel",
                "Fisher-Price",
                "Playmobil",
                "Nerf",
                "Melissa",
                "VTech",
                "Hot Wheels",
              ].map((brand, i) => (
                <div key={i}>
                  <input type="checkbox" /> {brand}
                </div>
              ))}
            </div>

            {/* AGE */}
            <div>
              <h6>Filter by Age</h6>
              {[
                "0-5 months",
                "5-8 months",
                "8-12 months",
                "1-2 years",
                "2-3 years",
                "3-4 years",
                "4-6 years",
                "7-10 years",
                "10-12 years",
                "12-14 years",
              ].map((age, i) => (
                <div key={i}>
                  <input type="checkbox" /> {age}
                </div>
              ))}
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
export default Bestseller;
