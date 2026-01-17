// components/sections/Products.tsx

import Container from "../ui/Container";

const products = [
  {
    title: "Portable Office Cabin",
    category: "Portable Cabins",
    description: "Fully furnished office spaces",
  },
  {
    title: "Security Guard Cabin",
    category: "Security Cabins",
    description: "Durable guard posts",
  },
  {
    title: "Marine Container",
    category: "Marine Containers",
    description: "Heavy-duty marine-grade containers",
  },
];

export default function Products() {
  return (
    <section className="py-20 bg-gray-100">
      <Container>
        <h2 className="text-center text-4xl font-bold text-black">
          Our Products & Services
        </h2>
        <p className="text-center text-gray-600 mt-2">Browse our comprehensive range of portable cabins, containers, and prefabricated structures</p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
            >
              <span className="text-sm text-red-700 font-semibold">
                {item.category}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-black">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.description}</p>
              <button className="mt-4 text-red-700 font-semibold">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
