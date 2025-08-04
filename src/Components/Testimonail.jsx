import React, { useRef } from 'react'
import next_icon from '../assets/next-icon.png'
import back_icon from '../assets/back-icon.png'
import user1 from '../assets/user-1.png'
import user2 from '../assets/user-2.png'
import user3 from '../assets/user-3.png'
import user4 from '../assets/user-4.png'

const Testimonail = () => {
  const slider = useRef();
  let tx = 0;
  
  const slideforward = () => {
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  }
  
  const slidebackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  }

  return (
    <div className='my-10 md:my-20 mx-auto px-4 md:px-[8%] w-full max-w-[1200px] flex relative' id='Testimonials'> 
      <img 
        className='bg-[#212EA0] absolute top-1/2 right-0 p-2 md:p-[15px] w-10 md:w-[50px] rounded-full cursor-pointer translate-y-[-50%] z-10' 
        onClick={slideforward} 
        src={next_icon} 
        alt="Next" 
      />
      <img 
        className='bg-[#212EA0] absolute top-1/2 left-0 p-2 md:p-[15px] w-10 md:w-[50px] rounded-full cursor-pointer translate-y-[-50%] z-10' 
        onClick={slidebackward} 
        src={back_icon} 
        alt="Previous" 
      />
      
      <div className='overflow-hidden w-full'>
        <ul className='flex w-[200%] overflow-x-hidden transition duration-500' ref={slider}>
          <li className='w-[50%] list-none p-2 md:p-5'>
            <div className='slide shadow-[0_0_20px_rgba(0,0,0,0.05)] p-4 md:p-10 rounded leading-relaxed'>
              <div className='user-info flex flex-col sm:flex-row items-center sm:items-start mb-4 text-sm md:text-base'>
                <img 
                  className='w-12 md:w-16 mr-0 sm:mr-3 mb-2 sm:mb-0 rounded-full border-2 md:border-4 border-[#212EA0]' 
                  src={user1} 
                  alt="User" 
                />
                <div className='text-center sm:text-left'>
                  <h3 className='text-[#212EA0] font-semibold'>William Jackson</h3>
                  <span>Educity, USA</span>
                </div>
              </div>
              <p className='text-sm md:text-base'>
                Choosing to purse my degree at Educity was one of the best decisions I've ever made. The supportive 
                community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my 
                expectations.
              </p>
            </div>
          </li>
          
          <li className='w-[50%] list-none p-2 md:p-5'>
            <div className='slide shadow-[0_0_20px_rgba(0,0,0,0.05)] p-4 md:p-10 rounded leading-relaxed'>
              <div className='user-info flex flex-col sm:flex-row items-center sm:items-start mb-4 text-sm md:text-base'>
                <img 
                  className='w-12 md:w-16 mr-0 sm:mr-3 mb-2 sm:mb-0 rounded-full border-2 md:border-4 border-[#212EA0]' 
                  src={user2} 
                  alt="User" 
                />
                <div className='text-center sm:text-left'>
                  <h3 className='text-[#212EA0] font-semibold'>William Jackson</h3>
                  <span>Educity, USA</span>
                </div>
              </div>
              <p className='text-sm md:text-base'>
                Choosing to purse my degree at Educity was one of the best decisions I've ever made. The supportive 
                community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my 
                expectations.
              </p>
            </div>
          </li>
          
          <li className='w-[50%] list-none p-2 md:p-5'>
            <div className='slide shadow-[0_0_20px_rgba(0,0,0,0.05)] p-4 md:p-10 rounded leading-relaxed'>
              <div className='user-info flex flex-col sm:flex-row items-center sm:items-start mb-4 text-sm md:text-base'>
                <img 
                  className='w-12 md:w-16 mr-0 sm:mr-3 mb-2 sm:mb-0 rounded-full border-2 md:border-4 border-[#212EA0]' 
                  src={user3} 
                  alt="User" 
                />
                <div className='text-center sm:text-left'>
                  <h3 className='text-[#212EA0] font-semibold'>William Jackson</h3>
                  <span>Educity, USA</span>
                </div>
              </div>
              <p className='text-sm md:text-base'>
                Choosing to purse my degree at Educity was one of the best decisions I've ever made. The supportive 
                community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my 
                expectations.
              </p>
            </div>
          </li>
          
          <li className='w-[50%] list-none p-2 md:p-5'>
            <div className='slide shadow-[0_0_20px_rgba(0,0,0,0.05)] p-4 md:p-10 rounded leading-relaxed'>
              <div className='user-info flex flex-col sm:flex-row items-center sm:items-start mb-4 text-sm md:text-base'>
                <img 
                  className='w-12 md:w-16 mr-0 sm:mr-3 mb-2 sm:mb-0 rounded-full border-2 md:border-4 border-[#212EA0]' 
                  src={user4} 
                  alt="User" 
                />
                <div className='text-center sm:text-left'>
                  <h3 className='text-[#212EA0] font-semibold'>William Jackson</h3>
                  <span>Educity, USA</span>
                </div>
              </div>
              <p className='text-sm md:text-base'>
                Choosing to purse my degree at Educity was one of the best decisions I've ever made. The supportive 
                community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my 
                expectations.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonail