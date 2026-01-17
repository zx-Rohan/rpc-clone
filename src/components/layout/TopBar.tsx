// components/layout/TopBar.tsx
import { Mail, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[#9b1c1f] text-white text-sm ">
      <div className=" max-w-full px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Mail size={14} />
          <span>info@portablecabins.com</span>
        </div>

        <div className="flex items-center gap-2">
          <Phone size={14} />
          <span>+91 123 456 7890</span>
        </div>
      </div>
    </div>
  );
}
