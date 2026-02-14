import { useState } from "react"

export default function BeforeAfter() {
  const [position, setPosition] = useState(50)

  return (
    <section className="py-32 bg-[#faf7f3]">
      <div className="max-w-4xl mx-auto px-6 text-center mb-12">
        <h2 className="font-playfair text-4xl">Transformation</h2>
      </div>

      <div className="relative max-w-4xl mx-auto overflow-hidden rounded-3xl">
        <img src="/after.jpg" className="w-full" />

        <div
          className="absolute top-0 left-0 h-full overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <img src="/before.jpg" className="w-full" />
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 w-1/2"
        />
      </div>
    </section>
  )
}
