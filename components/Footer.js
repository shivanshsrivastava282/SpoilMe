import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-slate-950 text-white flex justify-center px-4 py-4 min-h-16 items-center text-center text-xs sm:text-sm'>
      <p>Copyright &copy; {currentYear} SpoilMe - All rights reserved</p>
    </footer>
  )
}

export default Footer