// components/sections/Newsletter.tsx
export default function Newsletter() {
  return (
    <section className="bg-neutral-900 py-20 text-white text-center">
      <h3 className="text-3xl font-bold">Subscribe to Our Newsletter</h3>
      <p className="mt-2 text-gray-400">
        Get the latest updates on products & projects
      </p>

      <div className="mt-8 flex justify-center gap-4 px-4 flex-col sm:flex-row">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full sm:w-96 rounded bg-neutral-800 px-4 py-3"
        />
        <button className="rounded bg-red-700 px-6 py-3">
          Subscribe →
        </button>
      </div>
    </section>
  );
}
