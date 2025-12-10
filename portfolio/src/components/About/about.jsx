import "./about.css";
import Card from "../Card/card";
import mern from "../../assets/mern.png"
import mysql from "../../assets/mysql.png"
import react from "../../assets/react.png"
import { useGSAP } from "@gsap/react";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);


function About() {
  useGSAP(()=>{
    gsap.from(".circle", { x: -100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      }
    })
    gsap.from(".line", { x: -100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      }
    })
    gsap.from(".aboutdetails h1", { x: -100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      }
    })
    gsap.from(".aboutdetails li", { y: -100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails li",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      }
    })
    gsap.fromTo(".rightabout .card", 
      { x: -100, opacity: 0}, 
      { x: 0, opacity: 1,
      duration: 1, 
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".rightabout",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      }
    })
  })
  return (
    <div id="about"> 
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li><span>FULL NAME</span>: Satyaprabha Yadav</li>
              <li><span>AGE</span>: 22</li>
              <li><span>GENDER</span>: Female</li>
              <li><span>LANGUAGE</span>: Hindi, English.</li>
            </ul>
          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li><span>DEGREE</span>: Bachelor's of Science in Information Technology</li>
              <li><span>INSTITUTION</span>: Mumbai University</li>
              <li><span>YEAR OF PASSING</span>: 2023</li>
            </ul>
          </div>
          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>Mern Stack Developer</li>
              <li>MySQL</li>
              <li>React Frontend Specialist</li>
            </ul>

          </div>
        </div>

      </div>
      <div className="rightabout">
        <Card title={"MERN STACK WEBDEVELOPER"} image={mern} />
        <Card title={"MySQL"} image={mysql} />
        <Card title={"React Frontend Specialist"} image={react} />

      </div>
      
    </div>
  )
}

export default About
