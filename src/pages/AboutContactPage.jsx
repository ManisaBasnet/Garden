import React from 'react'
import Intro from '../components/AboutUs/Intro'
import Mission from '../components/AboutUs/Mission'
import ItemSection from '../components/AboutUs/ItemSection'
import Team from '../components/AboutUs/Team'
import Stats from '../components/AboutUs/Stats'
import Contact from '../components/Contact/Contact'
import Form from '../components/Contact/Form'
import Service from '../components/AboutUs/Service'



const AboutContactPage = () => {
  return (
    <>
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <Intro/>

      {/* Mission & Values */}
      <Mission/>

      {/* What We Offer */}
      <ItemSection/>
      <Service/>

      {/* Team Section */}
      <Team/>

      {/* Stats Section */}
      <Stats/>

      {/* Contact Section */}
      <Contact/>
      <Form/>
    </div>
    </>
  )
}

export default AboutContactPage
