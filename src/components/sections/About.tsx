// components/sections/About.tsx
import Image from "next/image";
import Container from "../ui/Container";

const stats = [
  { label: "Experience", value: "10+ Years" },
  { label: "Projects", value: "5000+" },
  { label: "Quality", value: "ISO Certified" },
  { label: "Delivery", value: "Pan India" },
];

export default function About() {
  return (
    <section className="py-20 bg-white">
      <Container className="grid gap-12 lg:grid-cols-2 items-center">
        {/* Content */}
        <div>
          <h2 className="text-4xl font-bold leading-tight text-black">
            Strength, Mobility & <br /> Modern Modular Living
          </h2>

          <p className="mt-4 text-gray-600">
            Rudra Portable Cabins is dedicated to designing high-quality,
            cost-effective modular spaces. Our expertise covers prefabricated
            structures, portable cabins and beyond.
          </p>

          <ul className="mt-6 space-y-3 text-black">
            {[
              "Weather-protection and fireproof with mobility",
              "Robust thermal and sound insulation",
              "Flexible layouts and quick setup",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-red-700 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-black">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <button className="mt-8 text-red-700 font-semibold">
            Learn More About Us →
          </button>
        </div>

        {/* Image */}
        <div className="relative h-[400px] rounded-xl overflow-hidden">
          <Image
            src="/about.jpg"
            alt="Construction work"
            fill
            className="object-fit"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
