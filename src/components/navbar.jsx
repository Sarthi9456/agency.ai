import { useState } from 'react'
import assets from '../assets/assets'

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className='flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-50 bg-white dark:bg-gray-900'>
      <img
        src={theme === 'dark' ? assets.logo_dark : assets.logo}
        className='w-32 sm:w-40'
        alt='Agency logo'
      />
      <div className={`text-gray-700 dark:text-black sm:text-sm ${!sidebarOpen ? '' : 'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-black max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>
        <img src={assets.close_icon} alt="close icon" className='w-6 h-6 absolute top-4 right-4 cursor-pointer max-sm:block hidden' onClick={() => setSidebarOpen(false)} />

        <a onClick={() => setSidebarOpen(false)} href='#' className='sm:hover:border-b'>home</a>
        <a onClick={() => setSidebarOpen(false)} href='#services' className='sm:ml-8 sm:hover:border-b'>services</a>
        <a onClick={() => setSidebarOpen(false)} href='#works' className='sm:ml-8 sm:hover:border-b'>works</a>
        <a onClick={() => setSidebarOpen(false)} href='#contact' className='sm:hover:border-b'>contact</a>
      </div>
      <div className='flex items-center gap-2 sm:gap-4'>
        <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'>
          <img src={theme === 'dark' ? assets.sun_icon : assets.moon_icon} alt="theme toggle" className='w-6 h-6' />
        </button>
        <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} alt="menu icon" onClick={() => setSidebarOpen(true)} className='w-8 sm:hidden' />
        <a href="#contact" className='text-sm flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full cursor-pointer hover:scale-105 transition-all'>connect<img src={assets.arrow_icon} alt="arrow icon" /></a>
      </div>
    </div>
  )
}

export default Navbar
