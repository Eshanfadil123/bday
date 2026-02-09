import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import group from "../assets/group.jpeg";
import group1 from "../assets/group1.jpeg";
import group2 from "../assets/group2.jpeg";
import group3 from "../assets/group3.jpeg";
import group4 from "../assets/group4.jpeg";
import group5 from "../assets/group5.jpeg";
import group6 from "../assets/group6.jpeg";

import group8 from "../assets/group8.jpeg";
import group9 from "../assets/group9.jpeg";
import group10 from "../assets/group10.jpeg";
import group11 from "../assets/group11.jpeg";
import group12 from "../assets/group12.jpeg";
import group13 from "../assets/group13.jpeg";


import group16 from "../assets/group16.jpeg";
import group17 from "../assets/group17.jpeg";

import grou11 from "../assets/grou11.jpeg";
import "./explainsYou.css";
import { text } from "framer-motion/client";

const collageLayout = [
  { top: '0%', left: '0%', width: '260px', height: '290px' },
  { top: '0%', left: '18%', width: '320px', height: '220px' },
  { top: '0%', left: '40%', width: '270px', height: '190px' },
  { top: '0%', left: '59.2%', width: '300px', height: '200px' },
  { top: '0%', left: '80%', width: '350px', height: '230px' },
  { top: '30%', left: '64.5%', width: '220px', height: '300px' },
  { top: '44%', left: '0%', width: '280px', height: '200px' },
  { top: '74%', left: '0%', width: '270px', height: '180px' },
  { top: '36%', left: '80%', width: '300px', height: '150px' },
  { top: '60%', left: '80.5%', width: '300px', height: '290px' },
  { top: '75%', left: '60%', width: '300px', height: '180px' },
  { top: '33%', left: '18%', width: '300px', height: '70px' },
  { top: '44.5%', left: '19%', width: '290px', height: '130px' },
  { top: '75%', left: '39.5%', width: '300px', height: '170px' },
  { top: '65%', left: '19%', width: '300px', height: '240px' },
  { top: '30%', left: '39.5%', width: '370px', height: '300px' },
  { top: '75%', left: '39.5%', width: '270px', height: '170px' },


];



const images = [
  { text: "ikea day", img: group },
  { text: "first ikea", img: group1 },
  { text: "second dindima", img: group2 },
  { text: "easy-bites", img: group3 },
  { text: "first dindima", img: group4 },
  { text: "again ikea fam", img: group5 },
  { text: "one with the bob's bar", img: group6 },
  { text: "one where jo's bday", img: group8 },
  { text: "one with all the eating", img: group9 },
  { text: "one where we eat from ahaar", img: group10 },
  { text: "one with akaira from truffles", img: group11 },
  { text: "one with the yeshwanthpur metro", img: group12 },
  { text: "one where all got drenched", img: group13 },
  { text: "one with the dindima", img: group16 },
  { text: "one with the new block mirror", img: group17 },
  { text: "one with the new ramen place", img: grou11 },
];

export function ExplainsYou() {
  const [displayText, setDisplayText] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <div className="w-screen h-screen flex items-center justify-center flex-col gap-5 relative">

      {/* 🔹 Images behind button */}
      <div className="absolute inset-0  overflow-hidden z-0">
        {images.map((img, index) => {
          const style = collageLayout[index % collageLayout.length];

          return (
            <motion.div
              key={index}
              className="absolute image-wrapper"
              style={{
                top: style.top,
                left: style.left,
                width: style.width,
                height: style.height
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >

              <img
                src={img.img}
                alt="group"
                className="w-full h-full object-cover image"
              />

              <div className="image-overlay">
                <span className="image-text">{img.text}</span>
              </div>

            </motion.div>   

        );
        })}
      </div>





      {/* 🔹 Button */}
      <button
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => setDisplayText(prev => !prev)}
        className="relative z-10 rounded-[40px] bg-rose-400 p-3 
        cursor-pointer text-white font-['EB_Garamond'] 
        hover:scale-105 transition-transform duration-300"
      >
        {hover ? "click me" : "explains you"}
      </button>

      {/* 🔹 Text card */}
      {displayText && (
        <div className="relative z-10 p-10 bg-[#f9f9f9] rounded-[30px] text-card slide-in">
          <p className="text-[#9fa881] text-xl font-['Playfair_Display'] max-w-md mx-auto text-center leading-snug">
            You are a special person who brings positivity wherever you go.
            You are kind-hearted, supportive, and always ready to help others
            when they need it. Your friendly nature makes people feel comfortable
            around you, and you value her friendships deeply. Your honesty,
            cheerful attitude, and caring personality make you a truly special
            friend to all of us.
          </p>
        </div>
      )}
    </div>
  );
}
