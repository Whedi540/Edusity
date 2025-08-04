import React from 'react'
import msg_icon from '../assets/msg-icon.png'
import mail_icon from '../assets/mail-icon.png'
import phone_icon from '../assets/phone-icon.png'
import location_icon from '../assets/location-icon.png'

const Contact_us = () => {
  return (
    <div
      className='flex flex-col md:flex-row justify-center w-[90%] px-[8%] mt-[80px] mb-[50px] mx-auto gap-10'
      id='Contact'
    >
      <div className='w-full md:w-1/2'>
        <h3 className='flex items-center gap-2 font-semibold text-2xl'>
          Send us a message <img className='w-[30px]' src={msg_icon} alt='' />
        </h3>
        <p className='max-w-[500px] mt-3 text-gray-500'>
          Feel free to reach out through contact form or find out contact
          information below. Your feedback, questions and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <ul className='leading-8 mt-3 text-gray-500'>
          <li className='flex items-center gap-3'>
            <img className='w-[25px]' src={mail_icon} alt='' /> Contact Educity123@gmail.com
          </li>
          <li className='flex items-center gap-3'>
            <img className='w-[20px]' src={phone_icon} alt='' /> +1123-000-111
          </li>
          <li className='flex items-center gap-3'>
            <img className='w-[20px]' src={location_icon} alt='' />
            77 Massachusetts Ave, Cambridge, MA 01239, United States
          </li>
        </ul>
      </div>

      <div className='w-full md:w-1/2'>
        <form>
          <label className='flex' htmlFor='name'>
            Your Name
          </label>
          <input
            id='name'
            className='w-full p-2 bg-blue-50 rounded'
            type='text'
            placeholder='Enter Your Name'
          />
          <label className='flex mt-3' htmlFor='phone'>
            Phone Number
          </label>
          <input
            id='phone'
            className='w-full p-2 bg-blue-50 rounded'
            type='text'
            placeholder='Enter Phone Number'
          />
          <label className='flex mt-3' htmlFor='message'>
            Write Message Here
          </label>
          <textarea
            id='message'
            className='w-full p-2 bg-blue-50 rounded'
            placeholder='Enter Your Message'
            rows={5}
          ></textarea>
          <button
            type='submit'
            className='bg-[#212EA0] text-white text-base px-4 py-2 mt-6 rounded-full cursor-pointer hover:bg-[#1a2499] transition'
          >
            Submit Now
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact_us
