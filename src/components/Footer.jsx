import assets from '../assets/assets'

const Footer = () => {
  return (
    <footer className='bg-gray-800 dark:bg-gray-900 text-white py-12 px-4 sm:px-8 lg:px-16'>
      <div className='max-w-6xl mx-auto'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          <div>
            <img src={assets.logo} alt="Agency.AI" className='w-32 mb-4' />
            <p className='text-gray-300'>
              Transforming businesses with cutting-edge AI solutions.
            </p>
          </div>
          <div>
            <h3 className='text-lg font-semibold mb-4'>Quick Links</h3>
            <ul className='space-y-2'>
              <li><a href="#" className='text-gray-300 hover:text-white transition-colors'>Home</a></li>
              <li><a href="#services" className='text-gray-300 hover:text-white transition-colors'>Services</a></li>
              <li><a href="#works" className='text-gray-300 hover:text-white transition-colors'>Works</a></li>
              <li><a href="#contact" className='text-gray-300 hover:text-white transition-colors'>Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className='text-lg font-semibold mb-4'>Services</h3>
            <ul className='space-y-2'>
              <li className='text-gray-300'>AI Advertising</li>
              <li className='text-gray-300'>Content Creation</li>
              <li className='text-gray-300'>Digital Marketing</li>
              <li className='text-gray-300'>Social Media</li>
            </ul>
          </div>
          <div>
            <h3 className='text-lg font-semibold mb-4'>Follow Us</h3>
            <div className='flex space-x-4'>
              <a href="#" className='text-gray-300 hover:text-white transition-colors'>
                <img src={assets.facebook_icon} alt="Facebook" className='w-6 h-6' />
              </a>
              <a href="#" className='text-gray-300 hover:text-white transition-colors'>
                <img src={assets.twitter_icon} alt="Twitter" className='w-6 h-6' />
              </a>
              <a href="#" className='text-gray-300 hover:text-white transition-colors'>
                <img src={assets.instagram_icon} alt="Instagram" className='w-6 h-6' />
              </a>
              <a href="#" className='text-gray-300 hover:text-white transition-colors'>
                <img src={assets.linkedin_icon} alt="LinkedIn" className='w-6 h-6' />
              </a>
            </div>
          </div>
        </div>
        <div className='border-t border-gray-700 mt-8 pt-8 text-center'>
          <p className='text-gray-300'>
            &copy; 2024 Agency.AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer