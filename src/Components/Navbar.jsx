import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import logo from '../assets/logo.png';
import menu_icon from '../assets/menu-icon.png';
import cross_icon from '../assets/cross_icon.svg';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobilemenu, setMobilemenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`flex w-full items-center justify-between py-4 fixed top-0 left-0 z-10 px-[8%] transition-all duration-300 ${
        sticky ? 'bg-black shadow-md' : ''
      }`}
    >
      <div>
        <img className="w-[150px]" src={logo} alt="Logo" />
      </div>

      <ul className="md:flex hidden text-white gap-8">
        <Link to="Header" smooth={true} offset={-80} duration={500} className="cursor-pointer">Home</Link>
        <Link to="Program" smooth={true} offset={-80} duration={500} className="cursor-pointer">Program</Link>
        <Link to="About" smooth={true} offset={-80} duration={500} className="cursor-pointer">About us</Link>
        <Link to="Campus" smooth={true} offset={-80} duration={500} className="cursor-pointer">Campus</Link>
        <Link to="Testimonials" smooth={true} offset={-80} duration={500} className="cursor-pointer">Testimonials</Link>
      </ul>

      <Link to="Contact" smooth={true} offset={-80} duration={500}>
        <button className="bg-white px-6 py-2 rounded-full cursor-pointer hidden md:block">
          Contact us
        </button>
      </Link>

      <div onClick={() => setMobilemenu(true)} className="md:hidden cursor-pointer">
        <img className="w-7" src={menu_icon} alt="Menu" />
      </div>

      <div
        className={`fixed top-0 right-0 bottom-0 w-[70%] bg-white z-20 transform transition-transform duration-300 ease-in-out ${
          mobilemenu ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div onClick={() => setMobilemenu(false)} className="flex justify-end p-5 cursor-pointer">
          <img className="w-6" src={cross_icon} alt="Close" />
        </div>
        <ul className="flex flex-col gap-4 items-center mt-5 text-black font-medium text-lg">
          <Link to="Header" smooth={true} offset={-80} duration={500} onClick={() => setMobilemenu(false)} className="cursor-pointer">Home</Link>
          <Link to="Program" smooth={true} offset={-80} duration={500} onClick={() => setMobilemenu(false)} className="cursor-pointer">Program</Link>
          <Link to="About" smooth={true} offset={-80} duration={500} onClick={() => setMobilemenu(false)} className="cursor-pointer">About us</Link>
          <Link to="Campus" smooth={true} offset={-80} duration={500} onClick={() => setMobilemenu(false)} className="cursor-pointer">Campus</Link>
          <Link to="Testimonials" smooth={true} offset={-80} duration={500} onClick={() => setMobilemenu(false)} className="cursor-pointer">Testimonials</Link>
          <Link to="Contact" smooth={true} offset={-80} duration={500} onClick={() => setMobilemenu(false)}>
            <button className="bg-black text-white px-6 py-2 rounded-full">
              Contact us
            </button>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
