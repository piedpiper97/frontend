"use client";
import { motion } from "motion/react";
import React from "react";

const Text1 = () => {
  return (
    <>
      <div className="w-full flex flex-col gap-10 bg-black px-8 py-12 text-xl text-white md:px-16 md:py-16 md:text-3xl">
        <motion.p
          initial={{ y: 2, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="max-w-3xl self-start font-title"
        >
          &quot;Photography takes an instant out of time, altering life by
          holding it still.&quot;
          <span className="mt-4 block font-credits text-base text-gray-400 italic md:text-xl">
            - Dorothea Lange
          </span>
        </motion.p>
        <motion.p
          initial={{ y: -2, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="max-w-2xl self-end font-title"
        >
          &quot;Photography is the art of frozen time...the ability to store
          emotion and feelings within a frame&quot;
          <span className="mt-4 block font-credits text-base text-gray-400 italic md:text-xl">
            - Meshack Otieno
          </span>
        </motion.p>
      </div>
    </>
  );
};

export default Text1;
