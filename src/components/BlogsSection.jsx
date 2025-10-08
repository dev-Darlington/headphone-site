import Blog1 from "../assets/blogs/blog1.jpg";
import Blog2 from "../assets/blogs/blog2.jpg";
import Blog3 from "../assets/blogs/blog3.jpg";
import Blog4 from "../assets/blogs/blog4.jpg";
import { UpdateFollower } from "react-mouse-follower";
import { motion } from "motion/react";

const blogsData = [
  {
    id: 1,
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus dignissimos officiis ipsum dolores provident cum eaque exercitationem ab explicabo doloremque.",
    image: Blog1,
    link: "#",
  },
  {
    id: 2,
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus dignissimos officiis ipsum dolores provident cum eaque exercitationem ab explicabo doloremque.",
    image: Blog2,
    link: "#",
  },
  {
    id: 3,
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus dignissimos officiis ipsum dolores provident cum eaque exercitationem ab explicabo doloremque.",
    image: Blog3,
    link: "#",
  },
  {
    id: 4,
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus dignissimos officiis ipsum dolores provident cum eaque exercitationem ab explicabo doloremque.",
    image: Blog4,
    link: "#",
  },
];

const BlogsSection = () => {

  return (
    <section className="mb-15 bg-slate-100">
      <div
        className="
            container
            grid items-center justify-center
            text-center font-varela
            gap-10
          "
      >
        <div>
          <h3
            className="
                    text-2xl font-semibold font-poppins
                    uppercase
                  "
          >
            Blog
          </h3>
        </div>
        <div
          className="
                flex
                flex-col
                md:flex-row
                items-center
                justify-between
                w-full
              "
        >
          {blogsData.map((blog) => {
            return (
                <UpdateFollower
                className="mx-5"
                key={blog.id}
                mouseOptions={{
                    backgroundColor: "black",
                    followSpeed: 0.5,
                    zIndex: 9999,
                    scale: 4,
                    text: "read",
                    textFontSize: "3px",
                }}
                >
                <div className="
                            w-60
                            px-4 py-3 space-y-2
                            bg-slate-100
                            rounded-lg
                            shadow-2xl
                            text-left
                            hover:-translate-y-2
                            duration-300
                            flex
                            flex-col
                            items-center
                            mb-10
                          "
              >
                <a href={blog.link} className="inline-block">
                  <img
                    src={blog.image}
                    alt=""
                    className="
                                w-75
                              "
                  />
                </a>
                <h2
                  className="
                                text-sm font-bold text-black/70 line-clamp-1
                              "
                >
                  {blog.title}
                </h2>
                <p
                  className="
                                text-xs text-black/70 line-clamp-2
                              "
                >
                  {blog.text}
                </p>
              </div>
                </UpdateFollower>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;
