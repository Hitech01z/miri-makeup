export default function Contact() {
  return (
    <section id="contact" className="py-24 text-center px-6">
      <h2 className="text-4xl font-['Playfair_Display'] text-[var(--gold)] mb-6">
        Visit Us
      </h2>

      <p>Piazza II Giugno, 11/1, 10048 Vinovo TO, Italy</p>
      <p className="mt-2">Open – Closes 6:30 PM</p>

      <iframe
        className="w-full max-w-4xl h-64 mx-auto mt-8 rounded-xl"
        src="https://maps.google.com/maps?q=Vinovo%20Italy&t=&z=13&ie=UTF8&iwloc=&output=embed"
      />
    </section>
  );
}
