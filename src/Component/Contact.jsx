import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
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
      }, 3000);
    } catch (error) {
      console.log("FAILED...", error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  const contactLinks = [
    { label: "GitHub", value: "github.com/Avneesh-Sharma11", icon: <FaGithub /> },
    { label: "LinkedIn", value: "linkedin.com/in/avneesh-sharma11", icon: <FaLinkedin /> },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 py-20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-gray-400 text-lg">
            Have a project in mind? Let's talk about it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800/50 border-2 transition-all duration-300 focus:outline-none backdrop-blur-sm ${focused === "name"
                    ? "border-blue-500 bg-gray-800/80 shadow-lg shadow-blue-500/20"
                    : "border-gray-700/50 hover:border-gray-600"
                    }`}
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800/50 border-2 transition-all duration-300 focus:outline-none backdrop-blur-sm ${focused === "email"
                    ? "border-blue-500 bg-gray-800/80 shadow-lg shadow-blue-500/20"
                    : "border-gray-700/50 hover:border-gray-600"
                    }`}
                />
              </div>

              {/* Message Textarea */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  rows="5"
                  placeholder="Tell me about your project..."
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800/50 border-2 transition-all duration-300 focus:outline-none resize-none backdrop-blur-sm ${focused === "message"
                    ? "border-blue-500 bg-gray-800/80 shadow-lg shadow-blue-500/20"
                    : "border-gray-700/50 hover:border-gray-600"
                    }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || submitted}
                className={`w-full py-4 rounded-lg font-semibold text-white transition-all duration-300 relative overflow-hidden group ${submitted
                  ? "bg-green-500/50 cursor-default"
                  : "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105"
                  }`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white transition-opacity duration-300" style={{ mixBlendMode: "overlay" }} />
                <span className="relative">
                  {loading
                    ? "Sending..."
                    : submitted
                      ? "✓ Message Sent!"
                      : "Send Message"}
                </span>
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border-2 border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                Get in Touch
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Feel free to reach out! Whether you have a project idea, want to collaborate, or just want to chat.
              </p>
            </div>

            {/* Contact Links */}
            <div className="space-y-3">
              <a
                key={3}
                href={`mailto:avneesh149m@gmail.com?subject=Hello&body=I want to connect`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-lg border border-gray-700/50 bg-gray-800/30 hover:bg-gray-800/60 hover:border-gray-600 transition-all duration-300 group"
              >
                <div className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <FaEnvelope />
                </div>
                <div className="flex-grow">
                  <p className="text-xs text-gray-500 uppercase tracking-widest">
                    Email
                  </p>
                  <p className="text-gray-300 font-medium group-hover:text-blue-400 transition-colors">
                    avneesh149m@gmail.com
                  </p>
                </div>
                <span className="text-gray-500 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
              {contactLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={`https://${link.value}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-lg border border-gray-700/50 bg-gray-800/30 hover:bg-gray-800/60 hover:border-gray-600 transition-all duration-300 group"
                >
                  <div className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {link.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      {link.label}
                    </p>
                    <p className="text-gray-300 font-medium group-hover:text-blue-400 transition-colors">
                      {link.value}
                    </p>
                  </div>
                  <span className="text-gray-500 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              ))}
            </div>

            {/* Response Time */}
            <div className="p-4 rounded-lg bg-gray-800/40 border border-gray-700/50">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                Response Time
              </p>
              <p className="text-green-400 font-semibold">
                Usually within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}