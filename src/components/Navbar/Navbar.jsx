import React from "react";
import { Link } from "react-router-dom";
import Button from "./Button";
import logo from "../../img/logo.png";

function Navbar() {
  return (
    <nav className="bg-white px-4 sm:px-6 lg:px-8">
      <div className="w-full flex justify-between items-center flex-wrap gap-y-2">
        <div className="flex space-x-2">
          <Link to="/"><img className="w-30 h-30" src={logo} /></Link>
          <h1 className=" text-4xl py-9 font-bold text-blue-950">
            <Link to="/">Clinique Salvia</Link>
          </h1>
        </div>

        <ul className="flex space-x-6 text-navy-dark text-[18px] font-medium flex-wrap justify-center md:justify-start">
          <li className="px-1">
            <Link to="/" className="hover:text-blue-700 transition duration-300">Home</Link>
          </li>
          <li className="px-2">
            <Link to="/about" className="hover:text-blue-700 transition duration-300">About Us</Link>
          </li>
          <li className="px-2">
            <Link to="/services" className="hover:text-blue-700 transition duration-300">Services</Link>
          </li>
          <li className="px-2">
            <Link to="/blog" className="hover:text-blue-700 transition duration-300">Blog</Link>
          </li>
          <li className="px-2">
            <Link to="/contact" className="hover:text-blue-700 transition duration-300">Contact Us</Link>
          </li>
        </ul>

        <Button />
      </div>
    </nav>
  );
}
export default Navbar;
