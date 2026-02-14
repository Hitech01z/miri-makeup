import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

      {/* Background Motion Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop"
          alt="Luxury makeup styling"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Soft Glow */}
      <div className="absolute w-[600px] h-[600px] bg-[#d4af37]/10 blur-3xl rounded-full" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-3xl px-6"
      >
        <h1 className="font-playfair text-5xl md:text-7xl tracking-wide leading-tight text-white">
          Elevate Your Natural Beauty
        </h1>

        <p className="mt-6 text-lg md:text-xl tracking-[0.2em] text-white/90 uppercase">
          Luxury Makeup & Hair Styling in Vinovo, Italy
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <a
            href="#booking"
            className="px-8 py-4 bg-[#d4af37] text-white rounded-full hover:scale-105 transition"
          >
            Book Appointment
          </a>

          <a
            href="tel:+393381940160"
            className="px-8 py-4 border border-white text-white rounded-full hover:bg-white hover:text-black transition"
          >
            Call Now
          </a>
        </div>
      </motion.div>
    </section>
  )
}
