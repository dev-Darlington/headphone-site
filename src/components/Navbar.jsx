import { useState } from "react";
import { MdMenu } from "react-icons/md";
import { SlEarphones } from "react-icons/sl";
import { UpdateFollower } from "react-mouse-follower";
import { motion } from "motion/react";
import {Link, NavLink} from "react-router-dom"

const Navbar = () => {
  const NavList = [
    {
      id: 1,
      title: "Home",
      path: "/",
    },
    {
      id: 2,
      title: "Categories",
      path: "/categories",
    },
    {
      id: 3,
      title: "Blog",
      path: "/blog",
    },
    {
      id: 4,
      title: "About",
      path: "/about",
    },
    {
      id: 5,
      title: "Contact",
      path: "/contact",
    },
  ];

  // const [menuClick, setMenuClick] = useState(false);

  return (
    <div className="bg-brandDark text-white font-varela">
      <motion.nav initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 1, delay: 0.5}} className="container flex justify-between items-center py-8 px-3">
        {/* Logo Section */}
        <div>
          <Link to="/" className="text-xl font-bold uppercase">
            Playing /{" "}
            <span className="font-extralight text-white/70">Market</span>
          </Link>
        </div>
        {/* Menu Section */}
        <div className="hidden md:flex md:items-center">
            <ul className="flex items-center gap-4">
            {NavList.map((item) => {
              return (
                <li className="mx-2 font-extralight" key={item.id}>
                  <UpdateFollower
                    mouseOptions={{
                      backgroundColor: "white",
                      zIndex: 999,
                      followSpeed: 1.5,
                      scale: 5,
                      mixBlendMode: "difference",
                    }}
                  >
                    <Link
                      to={item.path}
                      className="inline-block hover:scale-120 text-sm py-2 px-3 transition duration-600 uppercase"
                    >
                      {item.title}
                    </Link>
                  </UpdateFollower>
                </li>
              );
            })}
          </ul>
          <UpdateFollower
            mouseOptions={{
              backgroundColor: "white",
              zIndex: 999,
              followSpeed: 1.5,
              scale: 5,
              mixBlendMode: "difference",
            }}
          >
            <button className="text-xl ml-5">
              <SlEarphones />
            </button>
          </UpdateFollower>
        </div>
        {/* Hamburger Menu */}
        <div className="md:hidden">
          <MdMenu
            // onClick={() => setMenuClick((prev) => !prev)}
            className="text-4xl"
          />
        </div>
      </motion.nav>
    </div>
  );
};
export default Navbar;
