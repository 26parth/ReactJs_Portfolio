import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "emailjs-com";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const ContactPage = () => {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await emailjs.send(
        "service_799tuns",      // Service ID
        "template_0rzch3g",     // Template ID
        data,                   // {name, email, message}
        "6M0CYB-DZVqmPixdi"     // Public Key / User ID
      );
      toast.success("Message sent successfully!");
      reset();
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Form */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white p-6 rounded-2xl shadow-lg space-y-4"
          >
            <input
              {...register("name", { required: true })}
              type="text"
              placeholder="Your Name"
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="Your Email"
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <textarea
              {...register("message", { required: true })}
              placeholder="Your Message"
              rows="5"
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-xl shadow hover:bg-blue-700 transition-all"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d495.7656979155223!2d72.70891768809358!3d23.307207662567517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2d0018b65e1d%3A0xbbd032759dd382bc!2sG.N%20Parmar%20('House')!5e1!3m2!1sen!2sin!4v1758188220703!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Footer Socials */}
      <div className="mt-12 text-center space-x-6 text-2xl">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <FaGithub className="inline-block hover:text-blue-600" />
        </a>
        <a href="https://www.linkedin.com/in/parthparmar8905?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
          <FaLinkedin className="inline-block hover:text-blue-600" />
        </a>
        <a href="mailto:yourmail@example.com">    
          <FaEnvelope className="inline-block hover:text-blue-600" />
        </a>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </section>
  );
};

export default ContactPage;
