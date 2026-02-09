import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion";
import { PicDrobe } from "./picDrobe";
import { ExplainsYou } from "./explainsYou";
import { CakePage } from "./cakePage";
import { useRef, useState } from "react";

import "./homePage.css"


export function HomePage() {

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.volume = 1;
      audio.play().catch(() => { });
    }

    setIsPlaying(!isPlaying);
  };


  const navigate = useNavigate();
  const picDrobeRef = useRef(null);
  const cakePageRef = useRef(null)
  const explainsYouRef = useRef(null);


  const scrollToExplainsYou = () => {
    explainsYouRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };


  const scrollToCakePage = () => {
    cakePageRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const scrollToPicDrobe = () => {
    picDrobeRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}

        transition={{ duration: 1.2, ease: "easeInOut" }}
      >

        <audio
          ref={audioRef}
          src="/music/bg-music.mp3"
          loop
          preload="auto"
        />




        <header className="absolute top-0 left-0 w-full z-50 ">
          <div className="relative inline-flex items-start ml-8 mt-0 mb-2">
            <h1 className="fixed text-9xl font-['EB_Garamond']  text-[#f7f7f7] icon-text"
              onClick={() => navigate("/landing")}>G</h1>
          </div>
          <div className="absolute top-8 right-50 left-50 p-4 text-white">
            <ul className="flex items-center justify-center gap-9">
              <li className="header-text cursor-pointer"
                onClick={scrollToPicDrobe}>PicDrobe</li>
              <li className="header-text cursor-pointer"
                onClick={scrollToExplainsYou}>explains you</li>
              <li className="header-text cursor-pointer"
                onClick={scrollToCakePage}>Cake-but-dummy</li>
            </ul>
          </div>
        </header>



        <div className="relative w-screen h-screen overflow-hidden">

          <button
            onClick={toggleMusic}
            className="glass-audio-btn"
          >
            {isPlaying ? "⏸ Pause" : "▶️ Play"}
          </button>


          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover brightness-55"
          >
            <source src="/video/g-video.mp4" type="video/mp4" />
          </video>



          <div className="relative z-10 flex items-center justify-center h-full">
            <div className="text-center">
              <h1 className="text text-5xl font-bold font-['EB_Garamond'] inline-block text-[#808080]">
                happy birthday{" "}
                <span className="text-[#f7f7f7] text-6xl font-['Bebas_Neue']">
                  Ganashreeee!
                </span>
              </h1>
            </div>
          </div>

        </div >

        <div ref={picDrobeRef}>
          <PicDrobe />
        </div>

        <div ref={cakePageRef}>
          <CakePage />
        </div>

        <div ref={explainsYouRef}>
          <ExplainsYou />
        </div>

      </motion.div>
    </>

  )
}