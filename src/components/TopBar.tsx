import { Mail, Phone } from "lucide-react";
import { FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa";

const TopBar = () => (
  <div className="bg-topbar text-topbar-foreground py-2 text-sm hidden md:block">
    <div className="container mx-auto flex items-center justify-between px-4">
      <div className="flex items-center gap-6">
        <a href="mailto:helentaxconsultants@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
          <Mail className="w-4 h-4" />
          helentaxconsultants@gmail.com
        </a>
        <a href="tel:+263782835152" className="flex items-center gap-2 hover:text-primary transition-colors">
          <Phone className="w-4 h-4" />
          Call: +263 78 283 5152
        </a>
      </div>
      <div className="flex items-center gap-2">
        <span className="mr-2">Follow Us & Chat:</span>
        <a href="#" className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
          <FaFacebookF className="w-3.5 h-3.5" />
        </a>
        <a href="#" className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
          <FaWhatsapp className="w-3.5 h-3.5" />
        </a>
        <a href="#" className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
          <FaInstagram className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </div>
);

export default TopBar;
