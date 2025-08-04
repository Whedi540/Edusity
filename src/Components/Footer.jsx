import React from 'react'

const Footer = () => {
  return (
    <div className="w-[90%] px-[8%] mx-auto">
      <hr className="mb-4 border-gray-300" />
      <div className="flex flex-col md:flex-row justify-between items-center text-center gap-4 pb-4">
  
        <div>
          <h3 className="text-sm text-gray-600">
            <span>&copy;</span> Educity, All rights reserved.
          </h3>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-sm text-gray-600">
          <h3 className="cursor-pointer hover:underline">Terms of Services</h3>
          <h3 className="cursor-pointer hover:underline">Privacy Policy</h3>
        </div>
      </div>
    </div>
  )
}

export default Footer
