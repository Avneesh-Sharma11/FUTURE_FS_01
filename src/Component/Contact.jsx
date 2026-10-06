import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaCheckCircle, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_PUBLIC_KEY
      );

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 4000);
    } catch (error) {
      console.log("FAILED...", error);
      alert("Something went wrong! You can also email me directly at avneesh149m@gmail.com");
    } finally {
      setLoading(false);
    }
  };

  const contactMethods = [
    {
      label: "Direct Phone / WhatsApp",
      value: "+91 6387167808",
      href: "tel:+916387167808",
      icon: <FaPhone className="text-emerald-600 dark:text-emerald-400" />,
      tag: "Call / WhatsApp",
    },
    {
      label: "Direct Email",
      value: "avneesh149m@gmail.com",
      href: "mailto:avneesh149m@gmail.com?subject=Opportunity%20/%20Inquiry",
      icon: <FaEnvelope className="text-blue-600 dark:text-blue-400" />,
      tag: "Primary Email",
    },
    {
      label: "LinkedIn Profile",
      value: "linkedin.com/in/avneesh687",
      href: "https://linkedin.com/in/avneesh687",
      icon: <FaLinkedin className="text-blue-600 dark:text-blue-400" />,
      tag: "Connect",
    },
    {
      label: "GitHub Repositories",
      value: "github.com/Avneesh687",
      href: "https://github.com/Avneesh687",
      icon: <FaGithub className="text-slate-800 dark:text-slate-200" />,
      tag: "Source Code",
    },
    {
      label: "LeetCode Profile",
      value: "500+ Solved &bull; 1500 Rating",
      href: "https://leetcode.com/u/Avneesh687/",
      icon: <SiLeetcode className="text-amber-500" />,
      tag: "50+ Contests",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 px-6 relative bg-white dark:bg-slate-950 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold text-xs tracking-wider uppercase mb-4 border border-blue-200 dark:border-blue-800 shadow-sm">
            <FaPaperPlane className="text-blue-600 dark:text-blue-400 text-xs" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Start a{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Whether you have an internship opening, a project idea, or just want to connect, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form Card */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Send a Direct Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  Your Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="e.g. John Doe"
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white border-2 transition-all duration-200 focus:outline-none text-sm ${
                    focused === "name"
                      ? "border-blue-500 bg-white dark:bg-slate-800 shadow-md shadow-blue-500/10"
                      : "border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="e.g. john@company.com"
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white border-2 transition-all duration-200 focus:outline-none text-sm ${
                    focused === "email"
                      ? "border-blue-500 bg-white dark:bg-slate-800 shadow-md shadow-blue-500/10"
                      : "border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  rows="4"
                  placeholder="Hi Avneesh, I'd like to discuss..."
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white border-2 transition-all duration-200 focus:outline-none text-sm resize-none ${
                    focused === "message"
                      ? "border-blue-500 bg-white dark:bg-slate-800 shadow-md shadow-blue-500/10"
                      : "border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || submitted}
                className={`w-full py-4 rounded-2xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                  submitted
                    ? "bg-emerald-600 shadow-emerald-500/25"
                    : "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
                }`}
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : submitted ? (
                  <>
                    <FaCheckCircle className="text-lg" />
                    <span>Message Sent Successfully!</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="text-sm" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Details & Socials */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-slate-900 dark:to-slate-800 border border-blue-100 dark:border-slate-800 shadow-sm">
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Quick Response Guaranteed
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                I actively check emails and messages. Typical response time is within a few hours.
              </p>
            </div>

            {contactMethods.map((method, idx) => (
              <a
                key={idx}
                href={method.href}
                target={method.href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {method.icon}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {method.label}
                    </p>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 font-semibold">
                      {method.tag}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {method.value}
                  </p>
                </div>
                <span className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all">
                  &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
