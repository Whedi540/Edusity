import React from 'react';
import Hero from '../assets/hero.png';
import dark_arrow from '../assets/dark-arrow.png';

const Header = () => {
  return (
    <div
      id="Header"
      className="flex w-full min-h-screen items-center justify-center bg-cover bg-center px-[5%] sm:px-[10%] text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(8,0,58,0.7), rgba(8,0,58,0.7)), url(${Hero})`,
      }}
    >
      <div className="text-center max-w-[800px]">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-semibold leading-tight">
          We Ensure Better Education for a Better World
        </h1>

        <p className="mt-4 mb-6 mx-auto max-w-[700px] text-sm sm:text-base leading-relaxed">
          Our cutting-edge curriculum is designed to empower students with the
          knowledge, skills, and experiences needed to excel in the dynamic field
          of education.
        </p>

        <button className="bg-white text-black text-sm sm:text-base px-6 sm:px-8 py-3 mt-3 rounded-full cursor-pointer inline-flex items-center justify-center">
          Explore More
          <img className="w-4 sm:w-5 ml-3" src={dark_arrow} alt="arrow" />
        </button>
      </div>
    </div>
  );
};

export default Header;
