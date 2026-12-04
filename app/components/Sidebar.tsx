/* eslint-disable @next/next/no-img-element */
'use client';
import { socialMediaLinks } from "../lib/social";
import { motion } from "framer-motion";

const Sidebar = () => {

  return (
    <>
      {/* Email Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="hidden md:flex fixed right-2 lg:right-13 top-9/12 z-20 -translate-y-1/2 flex-col items-center pointer-events-auto"
      >
        <motion.a
          href="mailto:anandabhilakshay@gmail.com"
          className="text-slate-300 font-mono p-2 lg:p-4 text-xs lg:text-sm hover:text-green-400 transition-all duration-300"
          style={{ writingMode: "vertical-lr" }}
          whileHover={{ scale: 1.1, x: -5 }}
        >
          anandabhilakshay@gmail.com
        </motion.a>
        <motion.div
          className="w-[1px] h-[315px] bg-green-400 mt-1"
          initial={{ height: 0 }}
          animate={{ height: 315 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Social Media Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="hidden md:flex fixed left-2 lg:left-13 top-1/3 z-20 -translate-y-1/2 flex-col items-center pointer-events-auto"
      >
        <motion.div
          className="w-[1px] h-[315px] bg-green-400 mt-1"
          initial={{ height: 0 }}
          animate={{ height: 315 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
        {socialMediaLinks?.map((item, index) => (
          <motion.a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className="py-4 lg:py-7 hover:fill-green-400"
            whileHover={{ scale: 1.1, x: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <motion.div whileHover={{ rotate: 10, scale: 1.2 }}>
              <img src={item.icon?.src} alt={item.name} className="w-6 h-6" />
            </motion.div>
          </motion.a>
        ))}
      </motion.div>
    </>
  );
};

export default Sidebar;
