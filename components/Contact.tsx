"use client";

import { assets } from "@/assets/assets";
import { motion } from "motion/react";
import Image from "next/image";
import React, { useState } from "react";

// Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local to start receiving suggestions
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const fieldClass =
  "w-full p-3 font-body text-white placeholder:text-gray-500 bg-white/5 border border-white/20 rounded-xl outline-none transition-colors focus:border-white/60";

const Contact = () => {
  const [result, setResult] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!accessKey) {
      setResult("Suggestions aren't being accepted just yet. Check back soon.");
      return;
    }

    setSubmitting(true);
    setResult("Sending...");

    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", "New photo suggestion - History in photos");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setResult("Thanks! Your suggestion has been sent.");
        form.reset();
      } else {
        setResult(data.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setResult("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      id="suggestion"
      className="w-full scroll-mt-20 bg-black px-8 py-12 text-white md:px-16 md:py-16"
    >
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-2 text-center font-credits text-base text-gray-400 md:text-lg"
      >
        Missing a moment?
      </motion.h4>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-center font-title text-3xl md:text-5xl"
      >
        Make a suggestion
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mx-auto mt-5 mb-12 max-w-2xl text-center font-body text-gray-300 md:text-lg"
      >
        Know of an iconic photo that belongs in this collection? Tell us what it
        is and why it matters.
      </motion.p>

      <motion.form
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9, duration: 0.5 }}
        onSubmit={onSubmit}
        className="mx-auto max-w-2xl"
      >
        <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            aria-label="Your name"
            required
            className={fieldClass}
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            aria-label="Your email"
            required
            className={fieldClass}
          />
        </div>
        <input
          type="text"
          name="photo"
          placeholder="Photo or moment (e.g. Tank Man, 1989)"
          aria-label="Photo or moment"
          required
          className={`${fieldClass} mb-6`}
        />
        <textarea
          rows={6}
          name="message"
          placeholder="Why should it be included?"
          aria-label="Why should it be included?"
          required
          className={`${fieldClass} mb-6 resize-none`}
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          type="submit"
          disabled={submitting}
          className="mx-auto flex w-max cursor-pointer items-center gap-2 rounded-full border border-white/60 px-8 py-3 font-title transition-colors duration-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Sending..." : "Send suggestion"}
          <Image src={assets.right_arrow_white} alt="" className="w-4" />
        </motion.button>

        <p
          aria-live="polite"
          className="mt-4 text-center font-credits text-sm text-gray-400"
        >
          {result}
        </p>
      </motion.form>
    </motion.section>
  );
};

export default Contact;
