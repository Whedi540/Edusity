import React from 'react'
import program_1 from '../assets/program-1.png'
import program_2 from '../assets/program-2.png'
import program_3 from '../assets/program-3.png'
import program_icon1 from '../assets/program-icon-1.png'
import program_icon2 from '../assets/program-icon-2.png'
import program_icon3 from '../assets/program-icon-3.png'

const Programs = () => {
  return (
       <div className='mt-[80px] mx-auto w-[90%] px-[8%] flex items-center justify-between' id='Program'>
        <div className='basis-[31%] relative group overflow-hidden'>
            <img className='w-full rounded block' src={program_1} alt="" />
            <div className="absolute top-0 left-0 right-0 bottom-0 text-white flex flex-col items-center justify-center
             opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
             transition-all duration-500 ease-in-out" style={{background:'rgba(0,15,152,0.3)'}}>
                <img className='w-[60px] mb-[10px]' src={program_icon1} alt="" />
                <p>Graduation Degree</p>
            </div>
        </div>
        <div className='basis-[31%] relative group overflow-hidden'>
            <img className='w-full rounded block' src={program_2} alt="" />
             <div className="absolute top-0 left-0 right-0 bottom-0 text-white flex flex-col items-center justify-center
             opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
              transition-all duration-500 ease-in-out" style={{background:'rgba(0,15,152,0.3)'}}>
                <img className='w-[60px] mb-[10px]' src={program_icon2} alt="" />
                <p>Master Degree</p>
            </div>
        </div>
        <div className='basis-[31%] relative group overflow-hidden'>
            <img className='w-full rounded block' src={program_3} alt="" />
             <div className="absolute top-0 left-0 right-0 bottom-0 text-white flex flex-col items-center justify-center
             opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
             transition-all duration-500 ease-in-out" style={{background:'rgba(0,15,152,0.3)'}}>
                <img className='w-[60px] mb-[10px]' src={program_icon3} alt="" />
                <p>Post Graduation</p>
            </div>
        </div>
    </div>
  )
}

export default Programs