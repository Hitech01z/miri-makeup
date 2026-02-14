import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Booking() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Booking request sent successfully!");
  };

  return (
    <section id="booking" className="py-16 md:py-32 px-4 md:px-6 bg-white">
      <div className="max-w-xl mx-auto">
        <h2 className="font-playfair text-2xl md:text-4xl text-center mb-8 md:mb-12">
          Book Your Appointment
        </h2>

        {/* Progress Bar */}
        <div className="h-1 bg-gray-200 rounded mb-8 md:mb-10">
          <div
            className="h-1 bg-[#d4af37] rounded transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
              >
                <label className="block mb-3 md:mb-4 font-medium text-sm md:text-base">
                  Select Service
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full p-3 md:p-4 border rounded-xl mb-6 text-sm md:text-base"
                >
                  <option value="">Choose a service</option>
                  <option>Bridal Makeup</option>
                  <option>Event Makeup</option>
                  <option>Hair Styling</option>
                  <option>Professional Blowout</option>
                  <option>Glam Package</option>
                </select>

                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full px-4 md:px-6 py-3 md:py-4 bg-[#d4af37] text-white rounded-full text-sm md:text-base font-medium"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
              >
                <label className="block mb-2 font-medium text-sm md:text-base">
                  Select Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full p-3 md:p-4 border rounded-xl mb-6 text-sm md:text-base"
                />

                <label className="block mb-2 font-medium text-sm md:text-base">
                  Select Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full p-3 md:p-4 border rounded-xl mb-6 text-sm md:text-base"
                />

                <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-full md:w-1/2 border border-gray-300 py-3 md:py-4 rounded-full text-sm md:text-base font-medium"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-full md:w-1/2 bg-[#d4af37] text-white py-3 md:py-4 rounded-full text-sm md:text-base font-medium"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 md:p-4 border rounded-xl mb-3 md:mb-4 text-sm md:text-base"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 md:p-4 border rounded-xl mb-3 md:mb-4 text-sm md:text-base"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 md:p-4 border rounded-xl mb-3 md:mb-4 text-sm md:text-base"
                />

                <textarea
                  name="message"
                  placeholder="Additional Notes"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 md:p-4 border rounded-xl mb-6 text-sm md:text-base"
                />

                <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-full md:w-1/2 border border-gray-300 py-3 md:py-4 rounded-full text-sm md:text-base font-medium"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    className="w-full md:w-1/2 bg-[#d4af37] text-white py-3 md:py-4 rounded-full text-sm md:text-base font-medium"
                  >
                    Confirm Booking
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
