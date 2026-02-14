import Reveal from "./Reveal";

const pricing = [
  {
    title: "Bridal Glam",
    price: "€250",
    features: ["Full Bridal Makeup", "Hair Styling", "Luxury Products"],
  },
  {
    title: "Event Glam",
    price: "€120",
    features: ["Professional Makeup", "Long-lasting Finish"],
  },
  {
    title: "Hair Styling",
    price: "€80",
    features: ["Blowout or Curls", "Premium Finish"],
  },
];

export default function Pricing() {
  return (
    <section className="py-28 bg-[var(--nude)] px-6 text-center">
      <Reveal>
        <h2 className="text-5xl font-['Playfair_Display'] text-[var(--gold)] mb-12">
          Pricing
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {pricing.map((plan, index) => (
          <Reveal key={index} delay={index * 0.2}>
            <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-2">
              <h3 className="text-2xl font-semibold mb-4">
                {plan.title}
              </h3>

              <div className="text-4xl text-[var(--gold)] mb-6">
                {plan.price}
              </div>

              <ul className="text-gray-600 mb-8 space-y-2">
                {plan.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <a
                href="#booking"
                className="px-6 py-3 rounded-full bg-[var(--gold)] text-white"
              >
                Book Now
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
