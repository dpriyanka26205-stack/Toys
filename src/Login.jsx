import { Link } from "react-router-dom";
import { Collapse } from "bootstrap";

const toggleNavbar = () => {
  const nav = document.getElementById("nav");
  const bsCollapse = new Collapse(nav, {
    toggle: true,
  });
};
const Login = () => {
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
            <div>
                {/* Header */}
                <div
                    className="text-center py-3"
                    style={{ backgroundColor: "#d8c46b" }}
                >
                    <h2 className="fw-bold text-danger">Customer Login</h2>
                </div>

                {/* Body */}
                <div className="container py-5">
                    <div className="row align-items-center">

                        {/* Left Side - Login Form */}
                        <div className="col-md-6">
                            <h4 className="fw-bold mb-3">Email Address</h4>
                            <input
                                type="email"
                                placeholder="Enter your Email Id"
                                className="form-control mb-4 rounded-pill p-3"
                            />

                            <h4 className="fw-bold mb-3">Password</h4>
                            <input
                                type="password"
                                placeholder="Enter your Password"
                                className="form-control mb-4 rounded-pill p-3"
                            />

                            <div className="text-center">
                                <button className="btn btn-danger px-5 py-2 rounded-pill fw-bold">
                                    Sign In
                                </button>
                            </div>
                        </div>

                        {/* Right Side - Register */}
                        <div className="col-md-6 text-center">
                            <h3 className="fw-bold">Create An Account</h3>
                            <p className="fs-5">Sign Up for a new Account</p>

                            <Link to="/register">
                                <button className="btn btn-danger px-5 py-2 rounded-pill fw-bold">
                                    Register
                                </button>
                            </Link>
                        </div>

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
    )
};

export default Login;