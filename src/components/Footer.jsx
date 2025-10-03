import { FaFacebook, FaInstagram, FaMapLocation, FaPhone, FaWhatsapp, FaX } from "react-icons/fa6";
import { motion } from 'motion/react'
import Cards from '../assets/credit-cards.webp'

const footerAnimation = (delay) => {
    return {
        hidden: {
            opacity: 0,
            y: 100
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
            duration: 0.6,
            delay: delay
        }
        },
        
    }
}

const Footer = () => {
  return (
    <footer className="bg-primary pt-8 pl-5">
        <div className="container">
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-white">
        {/* Company Details Sections */}
        <motion.div
        variants={footerAnimation(0.2)}
        initial="hidden"
        whileInView="show"
        transition="transition"
        className="space-y-6">
          <h1 className="text-3xl font-semibold uppercase">Playing</h1>
          <p className="text-sm max-w-[300px]">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi
            ullam ipsa nihil, est quis vero ipsum nesciunt amet aut
            voluptatibus.
          </p>
          <div>
            <p className="flex items-center gap-2">
                <FaPhone />
                +234 (906) 171-0188
            </p>
            <p className="flex items-center gap-2 mt-2">
                <FaMapLocation /> Port Harcourt, Nigeria
            </p>
          </div>
        </motion.div>
        {/* Footer Links */}
        <motion.div
        variants={footerAnimation(0.4)}
        initial="hidden"
        whileInView="show"
        transition="transition">
            <h1 className="text-3xl font-semibold uppercase mb-3">Quick Links</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2">
            <div>
                <ul className="space-y-2">
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div>
                <ul className="space-y-2">
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            </div>
        </motion.div>
        {/* Social Links */}
        <motion.div
        variants={footerAnimation(0.6)}
        initial="hidden"
        whileInView="show"
        transition="transition">
            <h1 className="text-3xl font-semibold mb-3">Follow Us</h1>
            <div className="flex items-center gap-4">
                <FaFacebook className="text-3xl hover:scale-105 duration-300"/>
                <FaInstagram className="text-3xl hover:scale-105 duration-300"/>
                <FaWhatsapp className="text-3xl hover:scale-105 duration-300"/>
                <FaX className="text-3xl hover:scale-105 duration-300"/>
            </div>
            <div className="space-y-2">
                <p>Payment Methods</p>
                <img src={Cards} className="w-[80%]"/>
            </div>
        </motion.div>
      </div>
        {/* Copyright Section */}
        <p className="text-white text-center py-4 mt-8 border-t-1">© 2025. All Rights Reserved</p>
        </div>
    </footer>
  );
};

export default Footer;
