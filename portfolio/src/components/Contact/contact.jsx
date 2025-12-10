import "./contact.css"
import contact from '../../assets/contact.png'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

function Contact() {
  useGSAP(()=>{
    gsap.from(".leftcontact img", { x: -100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftcontact",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      }
    })
    gsap.from("form", { x: 100, 
      duration: 1, 
      opacity: 0, 
      stagger: 1,
      scrollTrigger: {
        trigger: "form",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      }
    })
  })
  return (
    <div id="contact">
        <div className="leftcontact">
            <img src={contact} alt="Contact" />

        </div>
        <div className="rightcontact">
            <form action="https://formspree.io/f/mvgbpywb" method="POST">
                <input name="Name" type="text" placeholder="Your Name" required />
                <input name="Email" type="email" placeholder="Your Email" required />
                <textarea name="Message" placeholder="Your Message" required id="message"></textarea>
                <button className="submit-btn" type="submit">Send</button>
            </form>

        </div>
    </div>
  )
}

export default Contact
