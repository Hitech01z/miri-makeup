import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar } from "react-icons/fa";
import Reveal from "./Reveal";

const reviews = [
  {
    name: "Giulia R.",
    text: "Absolutely stunning results. The most elegant makeup experience I’ve ever had.",
  },
  {
    name: "Francesca M.",
    text: "Professional, warm and incredibly talented. My bridal look was flawless.",
  },
  {
    name: "Alessia D.",
    text: "Luxury service from start to finish. Highly recommended!",
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-28 bg-[var(--cream)] px-6 text-center">
      <Reveal>
        <h2 className="text-5xl font-['Playfair_Display'] text-[var(--gold)] mb-4">
          5.0 ★ (22 Reviews)
        </h2>
      </Reveal>

      <div className="max-w-3xl mx-auto mt-12 relative">

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 rounded-3xl shadow-xl"
          >
            <div className="flex justify-center text-[var(--gold)] mb-4">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <p className="italic text-gray-700 mb-6">
              “{reviews[index].text}”
            </p>

            <h4 className="font-semibold">
              — {reviews[index].name}
            </h4>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-6 mt-8">
          <button onClick={prev} className="px-4 py-2 border rounded-full">
            ←
          </button>
          <button onClick={next} className="px-4 py-2 border rounded-full">
            →
          </button>
        </div>

      </div>
    </section>
  );
}
