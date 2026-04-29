import React from "react";
// import Navbar from './Nav'
import { useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { Link } from "react-router-dom";
import { useUser } from "./UserContext";
import { FaUser } from "react-icons/fa6";

const Hero = () => {
  const [donate, setDonate] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const { user } = useUser();
  console.log("User " + user);

  function handleDonate() {
    setDonate(!donate);
  }
  function handleOpen() {
    setMobileNav(!mobileNav);
  }
  return (
    <section
      className='
      bg-[url("https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-bg.jpg")]
      h-screen
      bg-cover
      bg-center
      relative
      w-screen
      overflow-hidden
      '
    >
      <div
        className="
        absolute
        inset-0
        bg-black/50
        "
      ></div>
      <nav
        className="
      flex
      justify-between
      items-center
      py-5
      px-12
      text-white
      text-md
      relative
      z-15
    "
      >
        <div>
          <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo-white.svg" />
        </div>
        <div>
          <ul
            className="
          gap-10
          hidden
          lg:flex
        "
          >
            <li className="text-green-500">Home</li>
            <li className="hover:text-green-500">
              <a href="AboutUs.jsx"></a>About us
            </li>
            <li className="hover:text-green-500">Our work</li>
            <li className="hover:text-green-500">Stories</li>
            <Link to="/auth">
              {user ? (
                <p>{user}</p>
              ) : (
                <li className="hover:text-green-500">Sign-inn</li>
              )}
            </Link>
          </ul>
        </div>
        <div className="">
          <button
            className="
        bg-white
        text-black
        px-7
        py-3
        text-lg
        rounded-sm
        hover:bg-green-500
        hidden
        lg:flex
        "
          >
            Donate
          </button>

          <IoMdMenu
            className="lg:hidden flex text-white text-3xl"
            onClick={handleOpen}
          />
        </div>
      </nav>

      {mobileNav && (
        <div className="lg:hidden flex flex-col gap-10 bg-white  w-7xl absolute top-20 z-15 ">
          <ul
            className="
          gap-2
        "
          >
            <li className="text-green-500">Home</li>
            <li className="hover:text-green-500">
              <a href="AboutUs.jsx"></a>About us
            </li>
            <li className="hover:text-green-500">Our work</li>
            <li className="hover:text-green-500">Stories</li>
            <li className="hover:text-green-500">Contact</li>
          </ul>
        </div>
      )}
      <div
        className="relative
        z-10
       md:text-white
        mx-auto
        gap-2
        max-w-6xl
        flex
        flex-col
        items-center
        mt-20
        text-red-400
        "
      >
        {donate ? (
          <h1 className="text-7xl font-bold">Thank you for your donation</h1>
        ) : (
          <h1 className=" text-7xl font-bold">Empowering Change, One</h1>
        )}
        <h1
          className="
              text-7xl
              font-bold
            "
        >
          {" "}
          Step at a Time
        </h1>
        <p className="text-2xl mt-11 font-semibold">
          Every small act of kindness creates a ripple of positive change.
        </p>
        <p className="text-2xl font-semibold">
          {" "}
          Join us in making a difference lives together.
        </p>

        <button
          className="
        bg-green-500
        text-white
        px-7
        py-3
        mt-13
        text-lg
        rounded-sm
        "
          onClick={handleDonate}
        >
          {donate ? "donated" : "donate"}
        </button>
      </div>
    </section>
  );
};

export default Hero;
