import assets from '../assets/assets'

const Services = ({ theme }) => {
  const services = [
    {
      icon: assets.ads_icon,
      title: 'AI-Powered Advertising',
      description: 'Optimize your ad campaigns with intelligent targeting and real-time analytics.'
    },
    {
      icon: assets.content_icon,
      title: 'Content Creation',
      description: 'Generate high-quality content using advanced AI writing assistants.'
    },
    {
      icon: assets.marketing_icon,
      title: 'Digital Marketing',
      description: 'Comprehensive marketing strategies powered by machine learning insights.'
    },
    {
      icon: assets.social_icon,
      title: 'Social Media Management',
      description: 'Automate and optimize your social media presence across all platforms.'
    }
  ]

  return (
    <div id="services" className={`py-16 px-4 sm:px-8 lg:px-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
      <div className='max-w-6xl mx-auto'>
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          Our Services
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {services.map((service, index) => (
            <div key={index} className={`text-center p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} hover:shadow-xl hover:scale-105 transition-all duration-300`}>
              <img src={service.icon} alt={service.title} className='w-16 h-16 mx-auto mb-4' />
              <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{service.title}</h3>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services