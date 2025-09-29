import { NavLink } from "react-router-dom";
import { Phone, Mail, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "Admissions", href: "/admissions" },
    { name: "Facilities", href: "/facilities" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      {/* Top bar */}
      <div className="bg-blue-700 text-white py-2">
        <div className="container-width flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-4 w-4" />
              <span>info@azadhindividyalaya.edu.in</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="text-yellow-300 font-medium">
              📚 Admissions Open for 2024-25 | Apply Now!
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-width py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="font-bold text-xl text-blue-700">
                Azad Hindi Vidyalaya
              </h1>
              <p className="text-sm text-gray-500">
                Empowering Students with Knowledge & Values
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `relative font-medium transition-colors ${
                    isActive
                      ? "text-blue-700 border-b-2 border-blue-700"
                      : "text-gray-700 hover:text-blue-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <NavLink
              to="/admissions"
              className="px-4 py-2 bg-blue-700 text-white rounded-lg shadow hover:bg-blue-800 transition"
            >
              Apply Now
            </NavLink>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `font-medium ${isActive ? "text-blue-700" : "text-gray-700"}`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink
                to="/admissions"
                className="px-4 py-2 bg-blue-700 text-white rounded-lg shadow hover:bg-blue-800 transition w-fit mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Apply Now
              </NavLink>
            </div>
          </nav>
        )}
      </div>

     
    </header>
  );
};

export default Header;
