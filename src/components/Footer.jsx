import { Phone,MessageCircle } from "lucide-react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-blue-700 text-white py-12 ">
      <div className="container-width">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4">Azad Hindi Vidyalaya</h3>
            <p className="text-white/80 mb-4">
              A premier CBSE affiliated school committed to providing quality
              education and holistic development for students from Nursery to
              Class 12.
            </p>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2">
              <NavLink to="/about" className="block hover:text-yellow-300 transition">About Us</NavLink>
              <NavLink to="/academics" className="block hover:text-yellow-300 transition">Academics</NavLink>
              <NavLink to="/admissions" className="block hover:text-yellow-300 transition">Admissions</NavLink>
              <NavLink to="/contact" className="block hover:text-yellow-300 transition">Contact</NavLink>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <address className="not-italic text-white/80 space-y-2">
              <p>123 Education Street</p>
              <p>Knowledge City, State 123456</p>
              <p>info@azadhindividyalaya.edu.in</p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/60">© 2024 Azad Hindi Vidyalaya. All rights reserved.</p>
        </div>
        {/* WhatsApp floating button */}
        <a
          href="https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20admission%20at%20Azad%20Hindi%20Vidyalaya"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
