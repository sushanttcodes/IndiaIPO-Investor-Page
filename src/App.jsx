
import './App.css'
import Hero from './Component/Hero'
import Navbar from './Component/Navbar'
import About from './Component/About'
import Services from './Component/Services'
import Contact from './Component/Contact'
import Footer from './Component/Footer'
import Faq from './Component/Faq'

import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';



function App() {


  return (
    <>
      <div className="wrapper">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Contact />
        <Faq />
        <Footer />
      </div>
    </>
  )
}

export default App
