import { useState } from "react";
import { motion } from "framer-motion";
import pic1 from "../assets/pic1.jpeg";
import pic2 from "../assets/pic2.jpeg";
import pic4 from "../assets/pic4.jpeg";
import pic5 from "../assets/pic5.jpeg";
import pic6 from "../assets/pic6.jpeg";
import pic7 from "../assets/pic7.jpeg";
import pic8 from "../assets/pic8.jpeg";
import pic9 from "../assets/pic9.jpeg";

import "./picDrobe.css";
import { text } from "framer-motion/client";

const images = [{ src: pic1, text: "WE LOVE YOU" },
{ src: pic2, text: "YOU ARE AMAZING" },
{ src: pic4, text: "YOU ARE BEAUTIFUL" },
{ src: pic5, text: "YOU ARE KIND" },
{ src: pic6, text: "YOU ARE NOT THAT INNOCENT" },
{ src: pic7, text: "YOU ARE NOT THAT BRAVE" }, { src: pic8, text: "YOU ARE SWEET" },
{ src: pic9, text: "ASHTE" }];

export function PicDrobe() {
  const [active, setActive] = useState(0);

  const prev = () => {
    setActive((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setActive((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: 1 , ease: "easeIn" }}
    >

    <div className="coverflow-wrapper h-screen w-screen  flex items-center justify-center scroll-anime">

      <h1 className="bday-text text-[150px] absolute z-0 text-red-500 font-['EB_Garamond'] font-[600]">BIRTHDAY GIRL</h1>

      <div className="coverflow">
        {images.map((img, index) => {
          let position = "slide";
          let onClick = null;

          if (index === active) {
            position += " active";
          } else if (
            index === active - 1 ||
            (active === 0 && index === images.length - 1)
          ) {
            position += " left";
            onClick = prev;
          } else if (
            index === active + 1 ||
            (active === images.length - 1 && index === 0)
          ) {
            position += " right";
            onClick = next;
          }

          return (
            <div
              key={index}
              className={`slide-wrapper ${position} cursor-pointer`}
              onClick={onClick}
            >
              <img src={img.src} />
              <div className="hover-text font-['EB_Garamond']">{img.text}</div>
            </div>

          );
        })}
      </div>
    </div>
    </motion.div>
  );
}
