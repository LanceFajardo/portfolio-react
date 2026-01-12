import './App.css'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import AboutMe from './components/AboutMe'
import SkillsProjects from './components/SkillsProjects'
import ContactInfo from './components/ContactInfo'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <hr />
      <AboutMe />
      <SkillsProjects />
      <hr />
      <ContactInfo />
    </div>
  )
}

export default App
