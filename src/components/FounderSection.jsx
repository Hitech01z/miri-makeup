import { motion } from "framer-motion"

export default function FounderSection() {
  return (
    <section id="about" className="py-32 px-6 bg-[#fdfaf7]">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <motion.img
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1200&auto=format&fit=crop"
          alt="Professional makeup artist"
          className="rounded-3xl shadow-2xl object-cover w-full h-[600px]"
        />

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="h-[1px] w-16 bg-[#d4af37] mb-6" />

          <h2 className="font-playfair text-4xl md:text-5xl leading-tight">
            A Women-Owned Studio
            <br />
            Rooted in Elegance.
          </h2>

          <p className="mt-8 text-gray-600 leading-relaxed text-lg">
            With a 5.0-star reputation and 22 verified reviews,
            Miri Makeup & Hair has become a trusted beauty destination
            in Vinovo. Every client receives a tailored experience —
            from bridal glam to refined event styling.
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed">
            The studio blends precision, artistry, and luxury care,
            ensuring every look enhances confidence without compromising authenticity.
          </p>

          <p className="mt-6 uppercase tracking-[0.2em] text-sm text-[#d4af37]">
            Women-Owned • 5.0 ★ Rated • Vinovo, Italy
          </p>
        </motion.div>

      </div>
    </section>
  )
}
