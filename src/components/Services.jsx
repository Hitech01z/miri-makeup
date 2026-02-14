import { motion } from "framer-motion";
import { FaCrown, FaGem, FaMagic, FaHeart, FaSpa } from "react-icons/fa";

const services = [
  {
    title: "Bridal Makeup",
    icon: <FaCrown />,
    description:
      "Luxury bridal glam designed to last all day. Flawless, radiant, and timeless beauty for your special moment.",
  },
  {
    title: "Event Makeup",
    icon: <FaGem />,
    description:
      "Professional makeup tailored for birthdays, galas, and special occasions. Elegant and camera-ready.",
  },
  {
    title: "Hair Styling",
    icon: <FaMagic />,
    description:
      "From sleek blowouts to glamorous curls, our styling enhances your overall look effortlessly.",
  },
  {
    title: "Professional Blowouts",
    icon: <FaSpa />,
    description:
      "Smooth, voluminous finishes using premium techniques for long-lasting style.",
  },
  {
    title: "Glam Packages",
    icon: <FaHeart />,
    description:
      "Complete beauty packages combining makeup and hair styling for a full luxury experience.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-[var(--nude)] px-6">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] text-[var(--gold)] mb-4">
          Our Signature Services
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Each service is delivered with precision, luxury products, and a
          personalized approach to ensure you look and feel your absolute best.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="text-3xl text-[var(--gold)] mb-4 group-hover:scale-110 transition">
              {service.icon}
            </div>

            <h3 className="text-xl font-semibold mb-4 font-['Playfair_Display']">
              {service.title}
            </h3>

            <p className="text-gray-600 text-sm mb-6">
              {service.description}
            </p>

            <a
              href="#booking"
              className="text-[var(--gold)] font-semibold hover:underline"
            >
              Book Now →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
