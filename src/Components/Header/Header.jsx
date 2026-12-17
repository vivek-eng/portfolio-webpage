import React, { useState } from "react";
import { MdOutlineArrowOutward, MdMenu, MdClose } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const list = [
    { id: 1, name: "Home", link: "/#home" },
    { id: 2, name: "About", link: "/#about" },
    { id: 3, name: "Contact", link: "/#contact" },
    { id: 4, name: "Resume", link: "/resume" },
  ];

  const isActive = (link) => {
    const hash = link.split("#")[1];
    return (
      location.hash === `#${hash}` ||
      (!location.hash && hash === "home" && location.pathname === "/")
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative z-50 w-full px-3 sm:px-5 lg:px-08 py-2">
      
      <div
        className="max-w-7xl mx-auto flex items-center justify-between
                px-4 sm:px-6 py-3 sm:py-4 rounded-2xl
                bg-[#1B365D]/80 backdrop-blur-xl
                border border-white/10
                shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
      >
        <div className="absolute top-0 left-0 w-full h-8 z-20 pointer-events-none">
          <div className="snow-border"></div>
        </div>
        <Link to="/#home" onClick={closeMenu} className="shrink-0 no-underline">
          <span className="text-[#60C1E5] font-bold text-2xl sm:text-3xl lg:text-4xl">
            Vivek
          </span>
          <span className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl">
            Dev.
          </span>
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-10 list-none m-0 p-0">
            {list.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.link}
                  className={`relative text-base xl:text-lg font-medium no-underline
                                        transition-colors duration-300
                                        after:absolute after:left-0 after:-bottom-2
                                        after:h-0.5 after:bg-[#60C1E5]
                                        after:transition-all after:duration-300
                                        ${
                                          isActive(item.link)
                                            ? "text-[#60C1E5] after:w-full"
                                            : "text-[#D0E5EF] after:w-0 hover:text-[#60C1E5] hover:after:w-full"
                                        }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/contact"
          className="hidden lg:flex items-center gap-2
                        px-5 xl:px-6 py-3 rounded-lg
                        bg-linear-to-r from-blue-500 to-cyan-500
                        hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                        transition-all duration-300
                        font-semibold text-white no-underline"
        >
          Hire Me <MdOutlineArrowOutward className="text-xl" />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden text-white text-3xl p-1
                        hover:text-[#60C1E5] transition-colors"
        >
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      <div
        className={`lg:hidden absolute top-full left-4 right-4 sm:left-6 sm:right-6
                    mt-2 p-5 rounded-2xl
                    bg-[#1B365D]/95 backdrop-blur-xl
                    border border-white/10
                    shadow-[0_10px_30px_rgba(0,0,0,0.3)]
                    transition-all duration-300 origin-top
                    ${
                      menuOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-3 pointer-events-none"
                    }`}
      >
        <nav>
          <ul className="flex flex-col gap-2 list-none m-0 p-0">
            {list.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.link}
                  onClick={closeMenu}
                  className={`block px-4 py-3 rounded-lg
                                        text-base font-medium no-underline
                                        transition-all duration-300
                                        ${
                                          isActive(item.link)
                                            ? "text-[#60C1E5] bg-white/10"
                                            : "text-[#D0E5EF] hover:text-[#60C1E5] hover:bg-white/10"
                                        }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/contact"
          onClick={closeMenu}
          className="mt-4 w-full flex justify-center items-center gap-2
                        px-5 py-3 rounded-lg
                        bg-linear-to-r from-blue-500 to-cyan-500
                        font-semibold text-white no-underline
                        hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]
                        transition-all duration-300"
        >
          Hire Me <MdOutlineArrowOutward className="text-xl" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
