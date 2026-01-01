import "./Hero.css"
import heroImg from "../../assets/img/heroImg.png"

export default function Hero() {
  return (
    <div className="CP heroContainer">
        <div className="heroLeft">
            <p className="heroTitle">Effortless Hotel Booking Management</p>
            <p className="heroDesc">Handle reservations, guests, and operations in one powerful, easy-to-use platform.</p>
            {/* <a href="/" className="g-btn heroBtn" target="_blank">Try By Yourself</a> */}
        </div>
        <div className="heroRight rounded-xl overflow-hidden">
            <img src={heroImg} alt="" />
        </div>
    </div>
  )
}
