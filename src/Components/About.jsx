import React from 'react';
import about from '../assets/about.png';
import play_icon from '../assets/play-icon.png';

const About = () => {
  return (
    <div
      id="About"
      className="w-[90%] mt-[80px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 px-[5%] sm:px-[8%]"
    >
      <div className="relative w-full lg:w-[40%]">
        <img className="w-full rounded-md" src={about} alt="About" />
        <img
          className="absolute w-[50px] sm:w-[60px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-100 cursor-pointer"
          src={play_icon}
          alt="Play"
        />
      </div>
      
      <div className="w-full lg:w-[55%] text-center lg:text-left">
        <h3 className="text-sm sm:text-base text-blue-700 font-semibold mb-2">ABOUT UNIVERSITY</h3>
        <h2 className="text-2xl sm:text-3xl lg:text-[35px] font-semibold leading-snug mb-4">
          Nurturing Tomorrow's Leaders Today
        </h2>
        <p className="mb-3 text-gray-600 text-sm sm:text-base">
          Embark on a transformative educational journey with our university's comprehensive
          education programs. Our cutting-edge curriculum is designed to empower students
          with the knowledge, skills, and experiences needed to excel in the dynamic field of education.
        </p>
        <p className="mb-3 text-gray-600 text-sm sm:text-base">
          With a focus on innovation, hands-on learning, and personalized mentorship, our
          programs prepare aspiring educators to make a meaningful impact in classrooms,
          schools, and communities.
        </p>
        <p className="text-gray-600 text-sm sm:text-base">
          Whether you aspire to become a teacher, administrator, counselor, or educational leader,
          our diverse range of programs offer the perfect pathway to achieve your goals and unlock
          your full potential in shaping the future of education.
        </p>
      </div>
    </div>
  );
};

export default About;
