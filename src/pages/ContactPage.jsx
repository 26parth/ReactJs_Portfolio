import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const ContactPage = () => {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    emailjs.init("6M0CYB-DZVqmPixdi");
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await emailjs.send("service_do2lt17", "template_0rzch3g", {
        from_name: data.name,
        from_email: data.email,
        message: data.message,
      });

      toast.success("Message sent successfully!");
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Email failed! Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Background: Hero jaisa Black */
    <section id="contact" className="bg-black py-16 px-6 text-white min-h-screen border-t border-white/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Form */}
        <div>
          {/* Heading: Hero jaisa Gradient */}
          <h2 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text">
            Contact Me
          </h2>
          {/* Form: Dark Background like Project Card */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-[#111] p-6 rounded-2xl shadow-xl border border-white/10 space-y-4"
          >
            <input
              {...register("name", { required: true })}
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-white/20 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white"
            />
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-white/20 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white"
            />
            <textarea
              {...register("message", { required: true })}
              placeholder="Your Message"
              rows="5"
              className="w-full bg-black border border-white/20 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white"
            ></textarea>
            {/* Button: Hero jaisa Gradient */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-400 to-cyan-400 text-black px-6 py-2 rounded-xl font-bold shadow-lg hover:scale-105 transition-all"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.3018708135123!2d72.70687347437693!3d23.30716290564982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2d0018b65e1d%3A0xbbd032759dd382bc!2sG.N%20Parmar%20(&#39;House&#39;)!5e1!3m2!1sen!2sin!4v1770032639969!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Footer Socials: Hover colors changed to Green/Cyan */}
      <div className="mt-12 text-center space-x-6 text-3xl">
        <a href="https://github.com/26parth" target="_blank" rel="noreferrer">
          <FaGithub className="inline-block hover:text-green-400 transition-colors" />
        </a>
        <a href="https://www.linkedin.com/in/26parth" target="_blank" rel="noreferrer">
          <FaLinkedin className="inline-block hover:text-cyan-400 transition-colors" />
        </a>
        <a href="mailto:yourmail@example.com">
          <FaEnvelope className="inline-block hover:text-green-400 transition-colors" />
        </a>
      </div>

      <ToastContainer position="top-right" theme="dark" autoClose={3000} />
    </section>
  );
};

export default ContactPage;