import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const Footer = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Resources", path: "/resources" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="gradient-bg text-white">
      {/* Copyright */}
      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 bg-[#5e1e92]">
          <p className="text-center text-gray-200">
            © 2025 3 Peat Limited. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
