// components/sections/Testimonials.tsx
import Container from "../ui/Container";
const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Site Manager",
    text: "The portable cabins we purchased were outstanding. Installation was smooth and delivery was quick.",
  },
  {
    name: "Priya Sharma",
    role: "Project Head",
    text: "Instrumental in our multi-site expansion. Great attention to detail and support.",
  },
  {
    name: "Amit Patel",
    role: "Operations Manager",
    text: "Built to last and performed better than expected. Highly recommended!",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <h2 className="text-center text-4xl font-bold text-black">
          What Our Clients Say
        </h2>
        <p className="mt-2 text-center text-gray-600">
          Trusted by leading companies across India
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 text-black">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl bg-white p-6 shadow-sm"
            >
              <div className="mb-4 text-yellow-400">★★★★★</div>
              <p className="text-gray-700">{t.text}</p>
              <hr className="my-4" />
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
