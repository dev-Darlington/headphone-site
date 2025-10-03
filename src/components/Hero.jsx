import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { UpdateFollower } from "react-mouse-follower";
import { AnimatePresence, motion, easeInOut, easeOut } from "motion/react";
import Headphone1 from "../assets/headphone.png";
import Headphone2 from "../assets/headphone2.png";
import Headphone3 from "../assets/headphone3.png";

const fadeUp = (delay, initialY = 200) => {
  return {
    hidden: {
      opacity: 0,
      y: initialY,
      scale: 0.5,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: delay,
        ease: easeInOut,
      },
    },
    exit: {
      opacity: 0,
      y: 50,
      scale: 0.5,
      transition: {
        duration: 0.2,
        ease: easeOut,
      },
    },
  };
};

const headPhoneData = [
  {
    id: 1,
    image: Headphone1,
    title: "Headphones Wireless",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde eius omnis provident distinctio recusandae et voluptas aliquam architecto consequatur quas.",
    price: "$100",
    modal: "Modal Brown",
    bgColor: "#8b5958",
  },
  {
    id: 2,
    image: Headphone2,
    title: "Headphones Wireless",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde eius omnis provident distinctio recusandae et voluptas aliquam architecto consequatur quas.",
    price: "$100",
    modal: "Lime Green",
    bgColor: "#638153",
  },
  {
    id: 3,
    image: Headphone3,
    title: "Headphones Wireless",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde eius omnis provident distinctio recusandae et voluptas aliquam architecto consequatur quas.",
    price: "$100",
    modal: "Ocean Blue",
    bgColor: "#5d818c",
  },
];

const Hero = () => {
  const [activeData, setActiveData] = useState(headPhoneData[0]);
  const handleActiveData = (index) => {
    setActiveData(index);
  };

  return (
    <section className="bg-brandDark text-white font-varela">
      <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[700px] overflow-hidden px-10">
        {/* Headphone Info */}
        <div className="flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px]">
          <div className="space-y-2 text-center md:text-left">
            <UpdateFollower
              mouseOptions={{
                backgroundColor: "white",
                followSpeed: 1.5,
                zIndex: 9999,
                rotate: -720,
                mixBlendMode: "difference",
                scale: 10,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.h1
                  key={activeData.id}
                  variants={fadeUp(0.2, -100)}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="text-3xl lg:text-6xl font-bold font-varela"
                >
                  {activeData.title}
                </motion.h1>
              </AnimatePresence>
            </UpdateFollower>

            <AnimatePresence>
              <motion.p
                key={activeData.id}
                variants={fadeUp(0.5)}
                initial="hidden"
                animate="show"
                exit="exit"
                className="text-sm leading-loose tracking-wide font-light"
              >
                {activeData.subtitle}
              </motion.p>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <UpdateFollower
                mouseOptions={{
                  backgroundColor: activeData.bgColor,
                  zIndex: 9999,
                  followSpeed: 0.5,
                  scale: 6,
                  rotate: -720,
                  backgroundElement: (
                    <div>
                      <img src={activeData.image} alt="" />
                    </div>
                  ),
                }}
              >
                <motion.button
                  key={activeData.id}
                  variants={fadeUp(0.7)}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  style={{ background: activeData.bgColor }}
                  className="w-fit px-4 py-2 rounded"
                >
                  Get it Now
                </motion.button>
              </UpdateFollower>
            </AnimatePresence>
            {/* Headphone List Seperator */}
            <div className="flex items-center justify-center md:justify-start gap-4 !mt-24">
              <div className="w-20 h-[1px] bg-white"></div>
              <p className="uppercase text-sm">Best headphone for you!</p>
              <div className="w-20 h-[1px] bg-white"></div>
            </div>

            {/* Headphone List Switcher */}
            <div className="grid grid-cols-3 gap-10">
              {headPhoneData.map((item) => {
                return (
                  <UpdateFollower
                  key={item.id}
                  mouseOptions={{
                    followSpeed: 0.5,
                    zIndex: 9999,
                    backgroundColor: item.bgColor,
                    scale: 4,
                    textFontSize: "2.5px",
                    text: "Details",
                  }}
                  >
                  <div
                    key={item.id}
                    onClick={() => handleActiveData(item)}
                    className="grid grid-cols-2 place-items-center cursor-pointer"
                  >
                    <div>
                      <img src={item.image} alt="" className="w-[200px]" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-base font-bold">{item.price}</p>
                      <p className="text-xs font-normal text-nowrap">
                        {item.modal}
                      </p>
                    </div>
                  </div>
                  </UpdateFollower>
                );
              })}
            </div>
          </div>
        </div>
        {/* Hero Image */}
        <div className="flex flex-col justify-end items-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeData.id}
              initial={{ opacity: 0, scale: 0.9, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: easeInOut }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 100,
                transition: {
                  duration: 0.2,
                },
              }}
              src={activeData.image}
              alt=""
              className="w-[300px] md:w-[400px] xl:[550px]"
            />
          </AnimatePresence>
        </div>
        {/* Whatsapp Icon */}
        <div className="text-2xl text-white fixed bottom-10 right-10 hover:rotate-[360deg] transition duration-500 z-[99999] mix-blend-difference">
          <a href="">
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </section>
  );
};
export default Hero;
