import { UpdateFollower } from "react-mouse-follower";
import Headphone4 from "../assets/headphone4.png";
import { easeIn, motion } from "motion/react";
import { fadeUp } from "../assets/animations/FadeUp";

const Banner = () => {
  return (
    <section>
      <div
        className="
          container grid grid-cols-1
          py-14 space-y-6
          gap-12
          md:grid-cols-2 md:space-y-0
        "
      >
        {/* Banner Image  */}
        <div className="flex items-center justify-center">
          <motion.img
            initial={{
              opacity: 0,
              x: -50,
              rotate: -45,
            }}
            animate={{
              opacity: 1,
              x: 0,
              rotate: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: easeIn,
            }}
            src={Headphone4}
            alt=""
            className="
              w-[300px]
              md:w-[500px]
            "
          />
        </div>
        {/* Banner Text Info */}
        <div
          className="
            flex flex-col
            justify-center
          "
        >
          <div
            className="
              space-y-4
              text-center
              md:text-left
              lg:max-w-[450px]
            "
          >
            <motion.h1
              variants={fadeUp(0.7)}
              initial="hidden"
              whileInView="show"
              className="
                text-3xl font-semibold font-poppins
                lg:text-4xl
              "
            >
              The Latest Headphones With The Latest Technology
            </motion.h1>
            <motion.p
              variants={fadeUp(0.9)}
              initial="hidden"
              whileInView="show"
            >
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
              distinctio fuga ipsa iusto exercitationem cumque repellat et amet
              modi similique?
            </motion.p>

            <UpdateFollower
              mouseOptions={{
                backgroundColor: "white",
                followSpeed: 0.5,
                zIndex: 9999,
                mixBlendMode: "difference",
                scale: 5,
              }}
            >
              <motion.button
                variants={fadeUp(1.3)}
                initial="hidden"
                whileInView="show"
                className="
                  px-6 py-3
                  text-[#e33343]
                  border-2 border-[#e33343] rounded-md
                  hover:bg-[#e33343] hover:text-white transition duration-300
                "
              >
                Shop Now
              </motion.button>
            </UpdateFollower>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Banner;
