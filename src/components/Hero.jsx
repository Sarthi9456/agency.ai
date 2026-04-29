const Hero = ({ theme }) => {
  return (
    <div className={`relative min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-500 to-purple-600'}`}>
      <div className='relative z-10 text-center text-white px-4 sm:px-8 lg:px-16'>
        <h1 className='text-4xl sm:text-6xl lg:text-8xl font-bold mb-4'>
          Welcome to Agency.AI
        </h1>
        <p className='text-lg sm:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto'>
          We create innovative AI solutions to transform your business and drive growth.
        </p>
        <a href="#contact" className='inline-block bg-gradient-to-r from-primary to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl'>
          Get Started
        </a>
      </div>
    </div>
  )
}

export default Hero