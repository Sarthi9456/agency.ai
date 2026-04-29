import assets from '../assets/assets'

const Works = ({ theme }) => {
  const works = [
    {
      image: assets.work_mobile_app,
      title: 'Mobile App Development',
      description: 'AI-driven mobile applications for seamless user experiences.'
    },
    {
      image: assets.work_fitness_app,
      title: 'Fitness Tracking App',
      description: 'Personalized fitness solutions with intelligent recommendations.'
    },
    {
      image: assets.work_dashboard_management,
      title: 'Dashboard Management',
      description: 'Comprehensive data visualization and management platforms.'
    }
  ]

  return (
    <div id="works" className={`py-16 px-4 sm:px-8 lg:px-16 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
      <div className='max-w-6xl mx-auto'>
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          Our Works
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {works.map((work, index) => (
            <div key={index} className={`rounded-lg overflow-hidden shadow-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-white'} hover:shadow-xl hover:scale-105 transition-all duration-300`}>
              <img src={work.image} alt={work.title} className='w-full h-48 object-cover' />
              <div className='p-6'>
                <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{work.title}</h3>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{work.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Works