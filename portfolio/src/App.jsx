import StarsBackground from "./components/StarsBcakground/starsbg"
import Navbar from "./components/Nav/nav"
import Home from "./components/Home/home"
import About from "./components/About/about"
import Projects from "./components/Projects/projects"
import Contact from "./components/Contact/contact"




function App() {
  return (
    <div className="App"> 
      <StarsBackground />
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
