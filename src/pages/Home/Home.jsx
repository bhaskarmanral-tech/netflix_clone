import React from 'react'
import "./Home.css"
import Navbar from "../../components/Navbar/Navbar"
import hero_banner from "../../assets/hero_banner.jpg"
import hero_title from "../../assets/hero_title.png"
import play_icon from "../../assets/play_icon.png"
import info_icon from "../../assets/info_icon.png"
import Titlecards from "../../components/Titlecards/Titlecards"
import Footer from "../../components/Footer/Footer"


const Home = () => {
  return (
    <div className='home'>
        <Navbar/> 
        <div className='hero'>
          <img src={hero_banner} alt="" className='hero_banner'/>
          <div className="hero_caption">
            <img src={hero_title} alt="" className='hero_title'/>
            <p>Discovering his ties to a secret ancient order,a young man living in modern Istanbul embarks on a quest to save the city from an immortal enemy</p>
            <div className="hero_btns">
              <button><img src={play_icon} className='btn'/>Play</button>
              <button><img src={info_icon} className='btn dark-btn'/>More Info</button>
            </div>
          </div>
        </div>
        <Titlecards/>
        <Titlecards title="Blockbuster Movies" category={"upcoming"}/>
        <Titlecards title="Only on Netflix " category={"top_rated"}/>
        <Titlecards title="Upcoming Movies" category={"popular"}/>
        <Footer/>
    </div>
  )
}

export default Home
