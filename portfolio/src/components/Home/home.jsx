import "./home.css";
import Lottie from "lottie-react";
import gif from "../../assets/portfolio gif.json"; 
import { Typewriter } from "react-simple-typewriter";
import { Mail, FileDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Home() {
  useGSAP(()=>{
    let tl=gsap.timeline()
    tl.from(".line1", { y: 80,
      duration: 1,
      opacity: 0,
    })
    tl.from(".line2", { y: 80,
      duration: 1,
      opacity: 0,
      stagger: 0.2
    })
    tl.from(".line3", { y: 80,
      duration: 1,
      opacity: 0,
    })
    tl.from(".line4", { y:80,
      duration: 1,
      opacity: 0,
    })
    gsap.from(".lottie-anim", { x: 200,
      duration: 1,
      opacity: 0,
      ease: "back.out(2.5)",
    })
    gsap.from(".hire-btn", { y: 50,
      duration: 1,
      opacity: 0,
      ease: "back.out(2.5)",
    })
    gsap.from(".cv-btn", { y: 50,
      duration: 1,
      opacity: 0,
      ease: "back.out(2.5)",
    })
    gsap.from(".social-icons a", { y: 50,
      duration: 1,
      opacity: 0,
      ease: "back.out(2.5)",
      stagger: 0.2
    })
  },[])
  return (
    <div id="home">
      <div className="lefthome">
        <Lottie animationData={gif} loop={true} className="lottie-anim" />
      </div>
      <div className="righthome">
        <div className="homecontent">
          <div className="line1">Hello!</div>
          <div className="line2 gradient-text">I'm Satyaprabha Yadav</div>
          <div className="line3"> 
            <Typewriter words={["A web Developer", "Frontend Developer", "MERN Stack Developer"]} loop={true}
        cursor
        cursorStyle="_"
        typeSpeed={70}
        deleteSpeed={50}
        delaySpeed={1500} 
        />
          </div>
          
          <div className="line4">Frontend Developer specializing in building responsive, <br /> scalable, and performance-driven web applications.</div>

          <div className="buttons">
           <button className="hire-btn">Hire Me
            <Mail size={16} style={{marginLeft:"8px"}} />
           </button>
           <a href="/CV.docx" className="cv-btn">Download CV
            <FileDown size={18} style={{marginLeft:"8px"}} />
           </a>
         </div>
         <div className="social-icons">
  <a href="https://github.com/Satyaprabha12" target="_blank" rel="noopener noreferrer">
    <FaGithub />
  </a>
  <a href="https://www.linkedin.com/in/satyaprabha-yadav-8a7054306/" target="_blank" rel="noopener noreferrer">
    <FaLinkedin />
  </a>
  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
    <FaTwitter />
  </a>
  <a href="https://instagram.com/prxbhx_" target="_blank" rel="noopener noreferrer">
    <FaInstagram />
  </a>
</div>

        </div>
        

      </div>
      
    </div>
  )
}

export default Home
