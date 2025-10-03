import Icon1 from "../assets/icons/obj1.png";
import Icon2 from "../assets/icons/obj2.png";
import Icon3 from "../assets/icons/obj3.png";
import {motion} from 'motion/react';
import { UpdateFollower } from "react-mouse-follower";
import { fadeUp } from "../assets/animations/FadeUp";


const servicesArray = [
  {
    id: 1,
    image: Icon1,
    title: "Security",
    subtitle:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe, omnis? Possimus, amet.",
    delay: 0.2
  },
  {
    id: 2,
    image: Icon2,
    title: "Guarantee",
    subtitle:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe, omnis? Possimus, amet.",
    delay: 0.5
  },
  {
    id: 3,
    image: Icon3,
    title: "Affordability",
    subtitle:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe, omnis? Possimus, amet.",
    delay: 0.7
  },
];

const Services = () => {
  return (
    <section>
      <div className="grid grid-cols-1 place-items-center mt-10 font-varela">
        <div className="mb-5 py-2">
          <motion.h1 variants={fadeUp(0.2)} initial="hidden" whileInView="show" className="text-2xl font-semibold uppercase">Services</motion.h1>
        </div>
        <div className="flex flex-col md:flex-row gap-10">
          {servicesArray.map((service) => {
            return (
                <UpdateFollower
                key={service.id} 
                mouseOptions={{
                    backgroundColor: "white",
                    zIndex: 999,
                    followSpeed: 0.5,
                    mixBlendMode: "darken",
                    scale: 5,
                    backgroundElement: <div><img src={service.image} alt="" /></div>,
                }}
                >
              <motion.div variants={fadeUp(service.delay)} initial="hidden" whileInView="show" className="flex flex-col items-center text-center gap-2 max-h-[500px] max-w-[300px] bg-slate-50 shadow-lg py-10 md:px-3 px-3 rounded-lg">
                <img src={service.image} alt="" className="w-20" />
                <h3 className="font-semibold text-black/80">{service.title}</h3>
                <p className="text-sm font-extralight tracking-wide text-black/60">{service.subtitle}</p>
              </motion.div>
                </UpdateFollower>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Services;
