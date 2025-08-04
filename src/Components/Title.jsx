import React from 'react'

const Title = ( {subtitle,title}) => {
  return (
    <div className='text-center mt-[50px]'>
        <h1 className='text-[15px]'>{subtitle}</h1>
        <p className='text-3xl font-semibold'>{title}</p>
    </div>
  )
}

export default Title