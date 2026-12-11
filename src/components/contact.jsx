import { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-[#06080f] text-white px-4 sm:px-8 py-24 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[3px] text-purple-300 bg-purple-500/10 border border-purple-500/25 mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold">
            Let’s Work{" "}
            <span className="bg-linear-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 rounded-3xl bg-[#0d1220] border border-white/10 p-8 space-y-6">
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Have a project in mind or want to hire me for web development or
              graphic design? Send a message anytime.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/3 border border-white/10">
                <FaEnvelope className="text-purple-400" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <p className="text-sm font-medium">nayemshantobd@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/3 border border-white/10">
                <FaMapMarkerAlt className="text-purple-400" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-medium">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-3xl bg-[#0d1220] border border-white/10 p-8 sm:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#12182b] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#12182b] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">
                Message
              </label>
              <textarea
                rows="4"
                required
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3.5 rounded-xl bg-[#12182b] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-sm bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/25 hover:opacity-95 transition"
            >
              <FaPaperPlane size={14} />
              <span>Send Message</span>
            </button>

            {submitted && (
              <p className="text-sm text-emerald-400 pt-2">
                Thank you! Your message has been sent successfully.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
