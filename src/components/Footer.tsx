import { Link } from "react-router-dom";
import { FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-footer text-footer-foreground">
    <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Logo */}
      <div>
        <div className="mb-4">
          <span className="text-2xl font-extrabold text-secondary">HELEN'S</span>
          <br />
          <span className="text-xs uppercase tracking-[0.25em]">Tax Consultants</span>
        </div>
      </div>

      {/* Contact */}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Contact Information</h4>
        <p className="text-sm mb-2">callcentre@helenconsultant.com</p>
        <p className="text-sm">+263 772 000 000</p>
      </div>

      {/* Company */}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h4>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
          <Link to="/about" className="hover:text-secondary transition-colors">About Us</Link>
          <Link to="/services" className="hover:text-secondary transition-colors">Services</Link>
          <Link to="/contact" className="hover:text-secondary transition-colors">Contact Us</Link>
        </div>
      </div>

      {/* Social */}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Follow Us</h4>
        <div className="flex gap-3">
          <a href="#" className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
            <FaFacebookF className="w-4 h-4" />
          </a>
          <a href="#" className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
            <FaWhatsapp className="w-4 h-4" />
          </a>
          <a href="#" className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
            <FaInstagram className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>

    <div className="border-t border-footer-foreground/10">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between text-xs">
        <span>© 2025 · Helen's Tax Consultants. All rights reserved</span>
        <span>Designed by Tapiwa Ndemera</span>
      </div>
    </div>
  </footer>
);

export default Footer;
