import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Our Approach", path: "/approach" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Resources", path: "/resources" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <h1 className="font-bold text-xl text-[hsl(207,90%,14%)] cursor-pointer hover:opacity-80 transition-opacity">
                3 Peat Limited
              </h1>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span className={`font-medium transition-colors duration-200 cursor-pointer ${
                  isActive(item.path) 
                    ? "text-[hsl(164,35%,46%)] font-semibold" 
                    : "text-[hsl(0,0%,20%)] hover:text-[hsl(164,35%,46%)]"
                }`}>
                  {item.name}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <Button className="bg-[hsl(164,35%,46%)] text-white hover:bg-[hsl(164,35%,36%)] transition-colors duration-200">
                Contact Us
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-[hsl(0,0%,20%)]" />
            ) : (
              <Menu className="h-6 w-6 text-[hsl(0,0%,20%)]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span 
                  className={`block px-3 py-2 font-medium cursor-pointer ${
                    isActive(item.path) 
                      ? "text-[hsl(164,35%,46%)]" 
                      : "text-[hsl(0,0%,20%)] hover:text-[hsl(164,35%,46%)]"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <Button 
                className="w-full mt-2 bg-[hsl(164,35%,46%)] text-white hover:bg-[hsl(164,35%,36%)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
