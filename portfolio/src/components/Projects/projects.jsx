import Card from "../Card/card"
import "./projects.css"
import va from "../../assets/va.png"
import portfolio from "../../assets/portfolio.png"
import cc from "../../assets/cc.png"
import rpsgame from "../../assets/rpsgame.png"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

function Projects() {
  useGSAP(()=>{
    gsap.from("#main-title", { y: 100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: "#main-title",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      }
    })
    gsap.fromTo(".project-list .card",
       { y: 100, opacity: 0}, 
       { y: 0, opacity: 1,
      duration: 1, 
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".project-list",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      }
    })
  })
  return (
    <div id="projects">
      <h1 id="main-title">My Projects</h1>
      <div className="project-list">
        <Card title="VIRTUAL ASSISTANT" image={va}/>
        <Card title="ANIMATED PORTFOLIO" image={portfolio}/>
        <Card title="AI CHATBOT"/>
        <Card title="AI MOOD BASED PLAYLIST MAKER"/>
        <Card title="CURRENCY CONVERTER" image={cc}/>
        <Card title="ROCK PAPER SCISSORS" image={rpsgame}/>
        
      </div>
    </div>
  )
}

export default Projects
