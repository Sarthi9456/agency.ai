import { useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Works from './components/Works'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  const [theme, setTheme] = useState('light')

  return (
    <div className='min-h-screen'>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero theme={theme} />
      <Services theme={theme} />
      <Works theme={theme} />
      <Contact theme={theme} />
      <Footer theme={theme} />
    </div>
  )
}

export default App
