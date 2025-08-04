import React from 'react'
import Navbar from './Components/Navbar'
import Header from './Components/Header'
import Programs from './Components/Programs'
import Title from './Components/Title'
import About from './Components/About'
import Campus from './Components/Campus'
import Testimonail from './Components/Testimonail'
import Contact_us from './Components/Contact_us'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Header/>
      <Title subtitle='Our PROGRAM' title='What We Offer'/>
      <Programs/>
      <About/>
      <Title subtitle='Gallery' title='Campus Photo'/>
      <Campus/>
      <Title subtitle='TESTIMONAIL' title='What Student Says'/>
      <Testimonail/>
      <Title subtitle='Contact us' title='Get in Touch'/>
      <Contact_us/>
      <Footer/>
      </div>
  )
}

export default App
