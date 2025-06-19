import ContactButton from "./ContactButton";
import { Link } from "react-router-dom";
import NavLink from "./NavLink";
import { useState, useEffect } from "react";
import HamburgerIcon from "./HamburgerIcon";
import CloseIcon from "./CloseIcon";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  {
    /*  Scrolling Stuff*/
  }
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY || currentScrollY < 60) {
        // Scrolling up or near top of page
        setShowNav(true);
      } else {
        // Scrolling down
        setShowNav(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden"; // <html>
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.innerWidth >= 1024 && e.clientY < 80) {
        setShowNav(true);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <nav
      className={`fixed isolate top-0 left-0 w-screen justify-start lg:justify-between z-40 shadow flex flex-col lg:flex-row py-2 lg:py-3 px-site transition-all bg-opacity-80 duration-200 backdrop-blur 
      ${showNav ? "translate-y-0" : "-translate-y-full"}
      ${isOpen ? "h-screen bg-neutral-50" : "h-18 lg:h-auto bg-neutral-50"}`}
    >
   

      <div className="flex flex-row items-center lg:justify-normal justify-between w-full lg:w-auto gap-6">
        <Link onClick={() => setIsOpen(false)} to={"/"}>
          <div 
          className={`h-min text-base font-medium flex ${isOpen ? 'text-neutral-950' : 'text-neutral-950'}`}>
            Jordan Brittain
          </div>
        </Link>

        {/* Hamburger Button */}
        <button
          className="lg:hidden flex p-4"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {/* You can swap this for an actual icon */}
          <span className={`text-2xl ${isOpen ? 'text-neutral-950' : 'text-neutral-950'}`}>
            {isOpen ? <CloseIcon/> : <HamburgerIcon />}
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex text-base flex-row gap-1 items-center">
          <NavLink destination="/" text="My work" />
          <NavLink destination="about" text="About me" />
        </div>
      </div>

      <ContactButton />

      {/* Mobile Stuff */}
      <div className="lg:hidden">
        {/* Full-Screen Overlay Menu */}
        {isOpen && (
            <nav className="flex flex-col w-full text-xl">
              <div className="flex flex-col pb-6 pt-10">
                
                <Link onClick={() => setIsOpen(false)} to="/">
                  <p className="text-4xl font-medium py-5 border-t border-b border-black/20 text-neutral-950 transition-all">
                    My Work
                  </p>
                </Link>
                <Link onClick={() => setIsOpen(false)} to="/about">
                  <p className="text-4xl font-medium py-5 border-b border-black/20 text-neutral-950 transition-all">
                    About Me
                  </p>
                </Link>
              </div>

              
              <div className="flex flex-col gap-4 pt-3">
              <div className="text-lg hidden text-neutral-800 py-1 pr-12 border-neutral-300 w-full">
                Get in touch
              </div>
                <a href="mailto:jordan.brittain@gmail.com">
                  <p className="text-base text-neutral-950 transition-all">
                    jordan.brittain@gmail.com
                  </p>
                </a>
                <a
                  href="https://www.linkedin.com/in/jordan-brittain-8070a8a4/"
                  target="_blank"
                >
                  <p className="text-base text-neutral-950 transition-all">
                    LinkedIn
                  </p>
                </a>
              </div>
            </nav>        )}
      </div>
    </nav>
  );
}

export default Navigation;
