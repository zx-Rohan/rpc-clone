// components/sections/Hero.tsx
import Image from "next/image";
import Container from "../ui/Container";

export default function Hero() {
  return (
    <section className="relative h-[calc(100vh-128px)] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/hero-image.jpg"
        alt="City skyline"
        fill
        priority
        className="object-cover grayscale"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <Container className="relative z-10 h-full flex items-center justify-center text-center">
        <div className="max-w-4xl">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight">
            Trusted Manufacturing
            <br />
            Excellence
          </h1>

          <p className="mt-6 text-gray-200 text-lg md:text-xl">
            10+ Years Delivering Modular & Construction Solutions
          </p>

          <button className="mt-10 inline-flex items-center gap-2 rounded-md bg-[#9b1c1f] px-8 py-4 text-white text-base font-semibold hover:bg-[#7f1618] transition">
            Know Our Work →
          </button>
        </div>
      </Container>
    </section>
  );
}
