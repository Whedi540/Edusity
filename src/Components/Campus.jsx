import React from 'react';
import gallery1 from '../assets/gallery-1.png';
import gallery2 from '../assets/gallery-2.png';
import gallery3 from '../assets/gallery-3.png';
import gallery4 from '../assets/gallery-4.png';

const Campus = () => {
  return (
    <div className="mt-[70px] mx-auto w-[90%] px-[5%] text-center" id="Campus">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <img className="w-full rounded-lg object-cover" src={gallery1} alt="Campus 1" />
        <img className="w-full rounded-lg object-cover" src={gallery2} alt="Campus 2" />
        <img className="w-full rounded-lg object-cover" src={gallery3} alt="Campus 3" />
        <img className="w-full rounded-lg object-cover" src={gallery4} alt="Campus 4" />
      </div>
      <button className="bg-[#212EA0] text-white text-base px-8 py-3 mt-8 rounded-full cursor-pointer hover:bg-[#1a2380] transition duration-300">
        See More
      </button>
    </div>
  );
};

export default Campus;
