import { useState } from 'react'
import assets from '../assets/assets'

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message!')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div id="contact" className={`py-16 px-4 sm:px-8 lg:px-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
      <div className='max-w-4xl mx-auto'>
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          Contact Us
        </h2>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          <div>
            <h3 className={`text-2xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Get In Touch</h3>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
              Ready to transform your business with AI? Contact us today to discuss your project.
            </p>
            <div className='space-y-4'>
              <div className='flex items-center'>
                <img src={assets.email_icon} alt="email" className='w-6 h-6 mr-3' />
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>contact@agency.ai</span>
              </div>
              <div className='flex items-center'>
                <img src={assets.person_icon} alt="phone" className='w-6 h-6 mr-3' />
                <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
          <div>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label htmlFor="name" className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                />
              </div>
              <div>
                <label htmlFor="email" className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                />
              </div>
              <div>
                <label htmlFor="message" className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                ></textarea>
              </div>
              <button
                type="submit"
                className='w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-primary-dark transition-colors font-semibold'
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact