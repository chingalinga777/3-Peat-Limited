import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "AI Readiness", path: "/ai-readiness" },
    { name: "ROI Calculator", path: "/ai-roi-calculator" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="fixed top-0 left-0 right-0 bg-black shadow-lg z-50 border-b border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <h1 className="font-bold text-xl text-white cursor-pointer hover:opacity-80 transition-opacity">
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
                    ? "text-[#2CA58D] font-semibold" 
                    : "text-white hover:text-[#2CA58D]"
                }`}>
                  {item.name}
                </span>
              </Link>
            ))}
            <Link href="/portal/login">
              <Button variant="outline" className="border-[#2CA58D] text-[#2CA58D] hover:bg-[#2CA58D] hover:text-white transition-colors duration-200">
                Client Portal
              </Button>
            </Link>
            {!isActive("/") && (
              <Link href="/?proposal=true">
                <Button className="bg-[#2CA58D] text-white hover:bg-[#249677] transition-colors duration-200">
                  Contact Us
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-700">
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span 
                  className={`block px-3 py-2 font-medium cursor-pointer ${
                    isActive(item.path) 
                      ? "text-[#2CA58D]" 
                      : "text-white hover:text-[#2CA58D]"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </span>
              </Link>
            ))}
            <Link href="/portal/login">
              <Button 
                variant="outline" 
                className="w-full mt-2 border-[#2CA58D] text-[#2CA58D] hover:bg-[#2CA58D] hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Client Portal
              </Button>
            </Link>
            {!isActive("/") && (
              <Link href="/?proposal=true">
                <Button 
                  className="w-full mt-2 bg-[#2CA58D] text-white hover:bg-[#249677]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
