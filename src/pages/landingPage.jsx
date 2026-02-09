import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import balloon from "../assets/balloon.jpg";

/* 🔴 Fixed balloon layout (designer-controlled, no randomness) */
const balloonPositions = [
  "top-6 left-6 w-20",
  "top-12 left-32 w-28",
  "top-20 left-64 w-50",
  "top-8 right-10 w-50",
  "top-24 right-50 w-32",
  "top-70 right-50 w-38",
  "top-40 left-5 w-40",
  "top-52 right-5 w-20",
  "bottom-50 left-59 w-28",
  "bottom-8 right-24 w-24",
  "bottom-5 left-35 w-32",
  "bottom-60 left-25 w-22",
  "top-1/3 left-1/4 w-20",
  "top-1/4 right-1/4 w-28",
  "top-2/3 left-12 w-24",
  "bottom-1/3 right-12 w-20",
];

/* 🎈 Balloon background */
function BalloonBackground() {
  return (


    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="bg-rose-100">
      {balloonPositions.map((pos, index) => (
        <img
          key={index}
          src={balloon}
          alt="balloon"
          className={`absolute ${pos} object-contain opacity-90 floating-icon bg-rose-100`}
        />
      ))}
      </div>
    </div>
  );
}


export function LandingPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -200 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="relative w-screen h-screen flex flex-col items-center justify-center bg-white overflow-hidden">

        {/* 🎈 Background balloons */}
        <BalloonBackground />

        <div className="flex flex-col p-10 items-center justify-center z-10 text-animation">
          {/* 🌟 Foreground content */}
          <h1 className="welcome-text z-10 font-bold font-['EB_Garamond']">
            Ganashreee
          </h1>

          <p className="z-10 mt-1 mb-10 text-gray-400">
            A special surprise awaits
          </p>

          <div className="button-float">
            <button
              onClick={() => navigate("/home")}
              className="z-2 button-enter cursor-pointer"
            >
              Enter
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
