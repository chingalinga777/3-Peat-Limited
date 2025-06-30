import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const Footer = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Our Approach", path: "/approach" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Resources", path: "/resources" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="gradient-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Column 1: About & Contact */}
          <div>
            <h3 className="font-bold text-xl mb-4">3 Peat Limited</h3>
            <p className="text-gray-200 mb-6">
              Empowering SMEs with practical, results-driven AI solutions.
            </p>
            <div className="space-y-2 text-gray-200">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>hello@3peatlimited.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+44 20 1234 5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>London, UK</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <span className="block text-gray-200 hover:text-[hsl(164,35%,46%)] transition-colors duration-200 cursor-pointer">
                    {item.name}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Connect & Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect & Legal</h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-200 mb-2">Follow us:</p>
                <a 
                  href="#" 
                  className="inline-flex items-center text-gray-200 hover:text-[hsl(164,35%,46%)] transition-colors duration-200"
                >
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </a>
              </div>
              <div>
                <Link href="/privacy">
                  <span className="text-gray-200 hover:text-[hsl(164,35%,46%)] transition-colors duration-200 cursor-pointer">
                    Privacy Policy
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-gray-200">
            © 2025 3 Peat Limited. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
