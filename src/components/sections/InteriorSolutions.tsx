// components/sections/InteriorSolutions.tsx
import Image from "next/image";
import Container from "../ui/Container";

export default function InteriorSolutions() {
  return (
    <section className="bg-red-700 text-white py-20">
      <Container className="grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <h2 className="text-4xl font-bold">
            Portable Cabin <br /> Interior Solutions
          </h2>

          <p className="mt-4 text-red-100">
            We offer complete turnkey interiors for your portable cabin.
            From lighting and wiring to air conditioning, furniture and flooring.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Complete electrical installation with quality fittings",
              "Customized furniture solutions",
              "Plumbing, false ceilings & uPVC windows",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[420px] rounded-xl overflow-hidden">
          <Image
            src="/interior.jpg"
            alt="Interior solutions"
            fill
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
