import { DoorClosed  } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { NavLink , Link } from "react-router-dom";
import { ChevronDown } from 'lucide-react';


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  const dropdown = useRef()

 useEffect(() => {
  const handleClickOutside = (e) => {
    if (dropdown.current && !dropdown.current.contains(e.target)) {
      setProductOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


const actions = [
  { name: "Call", href: "tel:+911234567890" },
  { name: "Email", href: "mailto:info@example.com" },
  { name: "Whatsapp", href: "https://wa.me/911234567890" },
  { name: "Get Quotes", href: "/get-quotes" }
];



  useEffect(() => {
    if (open) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [open]);

  const links = [
    "Home",
    "Products",
    "About Us",
    "Contact",
    "Blogs",
    // "Call",
    // "Email",
    // "Whatsapp",
    // "Get Quotes",
    
  ];

  return (
    <nav className="py-5  bg-black   shadow-card">
      <div className="container">
        <div className="flex justify-between items-center">
          <Link class=' font-poppins text-[18px] font-semibold  text-white'>STAR TECHNOPLAST</Link>
          

          {/* Menu List */}
          <div
          className={`${
  open ? "left-0" : "left-[-100%]"
} menulist flex max-lg:absolute max-lg:w-full max-lg:h-screen max-lg:bg-black/50 max-lg:backdrop-blur-md max-lg:top-0 max-lg:flex-col max-lg:items-center max-lg:justify-center duration-300 ease-linear z-10 `}

          >
            <ul className=" flex gap-20">
              <div className="flex gap-6 max-lg:flex-col items-center relative">
                {links.map((nav, i) =>
                nav === "Products" ? (
                  <li key={i} className="relative">
                    <button
                      className=" text-white flex gap-1"
                      onClick={() => setProductOpen(!productOpen)}
                    >
                      Products  <ChevronDown/>
                    </button>

                    {/* Dropdown */}
                    {productOpen && (
                      <ul className="lg:absolute left-0 mt-2 bg-black text-white shadow-lg rounded-md w-40 py-2 z-50" ref={dropdown}>
                        {[
                          "Power Banks",
                          "Chargers",
                          "Bluetooth Speakers",
                          "Neckbands",
                          "Barbuds",
                          "Electronic Lighters",
                        ].map((sub, j) => (
                          <li key={j}>
                            <NavLink
                              to={`/products/${sub.toLowerCase()}`}
                              className="block  py-2 px-3 text-white  hover:bg-white hover:text-black font-poppins text-nowrap "
                              onClick={() => {
                                setProductOpen(false);
                                if (window.innerWidth < 1200) setOpen(false);
                              }}
                            >
                              {sub}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <NavLink
                    key={i}
                    className={({ isActive }) =>
                      isActive
                        ? 'text-white relative before:absolute before:bottom-0 before:left-[50%] before:translate-x-[-50%] before:h-[2px] before:w-full before:bg-white before:rounded-md before:content-[""]  before:duration-300 before:ease-linear'
                        : " text-white"
                    }
                    to={`/${nav.toLowerCase().replace(" ", "-")}`}
                    onClick={() => {
                      if (window.innerWidth < 1200) setOpen(false);
                    }}
                  >
                    {nav}
                  </NavLink>
                )
              )}</div>              
              <div className="flex gap-4">
  {actions.map((action, i) => (
    <a
      key={i}
      href={action.href}
      className="font-poppins text-white"
      target={action.name === "Whatsapp" ? "_blank" : "_self"}
    >
      {action.name}
    </a>
  ))}
</div>

            </ul>
            
          </div>

          {/* Hamburger */}
          <div
            className="flex flex-col lg:hidden z-10"
            onClick={() => setOpen(!open)}
          >
            <span
              className={`${
                open ? " translate-y-[9px] rotate-[45deg]" : ""
              } duration-300 ease-linear rounded-lg bar h-[2px] w-[30px] bg-[#6022EA]`}
            ></span>
            <span
              className={`${
                open ? "opacity-0 translate-x-[-30px]" : ""
              } bar h-[2px] w-[30px] duration-300 ease-linear rounded-lg bg-[#6022EA] my-2`}
            ></span>
            <span
              className={`${
                open ? " translate-y-[-9px] rotate-[-45deg]" : ""
              } duration-300 ease-linear rounded-lg bar h-[2px] w-[30px] bg-[#6022EA]`}
            ></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
