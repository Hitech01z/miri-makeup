import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f",
  "https://images.unsplash.com/photo-1519741497674-611481863552",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-[var(--cream)] px-6">
      <h2 className="text-center text-4xl font-['Playfair_Display'] text-[var(--gold)] mb-12">
        Our Work
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {images.map((img, i) => (
          <motion.img
            key={i}
            src={`${img}?auto=format&fit=crop&w=800&q=80`}
            alt="Beauty work"
            className="rounded-2xl cursor-pointer shadow-lg hover:scale-105 transition"
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelected(img)}
          />
        ))}
      </div>

      {selected && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelected(null)}
        >
          <motion.img
            src={selected}
            className="max-h-[80vh] rounded-xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          />
        </motion.div>
      )}
    </section>
  );
}
