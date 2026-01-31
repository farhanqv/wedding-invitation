import React from 'react'

const Navbar = ({ featureTitle }) => {
  return (
    <header className='sticky top-0 bg-white z-50 lg:h-20 h-14'>
      <nav className='flex justify-between items-center lg:p-6 p-4 h-full'>
        <div className='hidden lg:block font-semibold text-2xl'>
          {featureTitle}
        </div>
        <div className='lg:hidden'>
          ☰
        </div>
        <div className='lg:hidden'>
          Logo
        </div>
        <div>
          Profile
        </div>
      </nav>

    </header>
  )
}

export default Navbar