// components/layout/Footer.tsx

import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-gray-300 pt-20">
      <Container className="grid gap-12 md:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-white">RPC</h3>
          <p className="mt-4 text-sm">
            Designing and supplying durable, modern portable cabin solutions.
          </p>
         
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>About Us</li>
            <li>All Products</li>
            <li>Our Projects</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-semibold text-white">Our Products</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Portable Cabins</li>
            <li>Security Cabins</li>
            <li>Marine Containers</li>
            <li>PUF Panels</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white">Contact Us</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>123 Industrial Area, Delhi</li>
            <li>+91 123 456 7890</li>
            <li>info@rpcabins.com</li>
          </ul>
        </div>
      </Container>

      <div className="mt-12 border-t border-gray-700 py-6 text-center text-sm">
        © 2024 Rudra Portable Cabins. All rights reserved.
      </div>
    </footer>
  );
}
