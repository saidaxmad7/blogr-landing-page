import { useState } from "react";
import { Drawer } from "antd";
import Banner from "../home/Banner";

function Header() {
    const [open, setOpen] = useState(false);
    const [connectOpen, setConnectOpen] = useState(false);

    return (
        <header className="header">
            <div className="container">
                <nav className="header-nav">
                    {/* LEFT */}
                    <div className="header-nav-connect">
                        <div className="header-logo">
                            <img src="/logo.svg" alt="site logo" />
                        </div>

                        {/* DESKTOP MENU (QAYTDI) */}
                        <div className="header-nav-btns">
                            <button className="header-nav-button">Product</button>
                            <button className="header-nav-button">Company</button>
                            <button className="header-nav-button">Connect</button>
                        </div>
                    </div>

                    {/* DESKTOP AUTH (QAYTDI) */}
                    <div className="header-nav-login">
                        <button className="header-nav-login-button">
                            Login
                        </button>
                        <button className="header-nav-login-button header-nav-login-btn">
                            Sign up
                        </button>
                    </div>

                    {/* MOBILE MENU */}
                    <div className="header-nav-menu">
                        <button onClick={() => setOpen(true)}>
                            <img
                                src="/icon-hamburger.svg"
                                alt="menu icon"
                            />
                        </button>

                        <Drawer
                            placement="right"
                            onClose={() => setOpen(false)}
                            open={open}
                        >
                            <div className="mobile-menu">
                                <div className="mobile-menu-links">
                                    <button>Product</button>
                                    <button>Company</button>

                                    <button
                                        className="dropdown-btn"
                                        onClick={() =>
                                            setConnectOpen(!connectOpen)
                                        }
                                    >
                                        Connect
                                        <span
                                            className={
                                                connectOpen
                                                    ? "arrow open"
                                                    : "arrow"
                                            }
                                        >
                                            ˅
                                        </span>
                                    </button>

                                    {connectOpen && (
                                        <div className="dropdown-box">
                                            <button>Contact</button>
                                            <button>Newsletter</button>
                                            <button>LinkedIn</button>
                                        </div>
                                    )}
                                </div>

                                <div className="mobile-menu-auth">
                                    <button>Login</button>
                                    <button className="signup">Sign Up</button>
                                </div>
                            </div>
                        </Drawer>
                    </div>
                </nav>

                <Banner />
            </div>
        </header>
    );
}

export default Header;
