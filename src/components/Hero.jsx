import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src="/bg-video (1).mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Accent Glows */}
      <motion.div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-gray-900 via-gray-700/40 to-transparent blur-3xl opacity-40"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 1.5 }}
      ></motion.div>
      <motion.div
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-white/10 via-gray-700/30 to-transparent blur-3xl opacity-30"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2 }}
      ></motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-2xl px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl md:text-7xl font-bold uppercase tracking-wide">
          Evoque Wear
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-gray-300 tracking-widest">
          Site Coming Soon
        </p>

        {/* Divider line */}
        <motion.div
          className="w-24 h-[2px] bg-white/40 mx-auto mt-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        />

        {/* Email capture */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-3 rounded-2xl bg-transparent border border-white/40 text-white focus:outline-none focus:border-white w-72 placeholder-gray-400"
          />
          <button className="px-8 py-3 rounded-2xl bg-white text-black font-semibold tracking-wide hover:bg-gray-200 transition-all duration-300 shadow-lg shadow-white/20">
            Notify Me
          </button>
        </motion.div>

        {/* Footer note */}
        <p className="mt-12 text-sm text-gray-500">
          © {new Date().getFullYear()} Stay Raw. All rights reserved.
        </p>
      </motion.div>
    </section>
  );
}
