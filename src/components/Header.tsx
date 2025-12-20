
import React, { useState } from 'react';
import { Menu, X, Users } from 'lucide-react';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Users className="w-8 h-8" />
            <span className="text-xl font-bold">CustomerHub</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#dashboard" className="hover:text-blue-200 transition">Dashboard</a>
            <a href="#customers" className="hover:text-blue-200 transition">Customers</a>
            <a href="#analytics" className="hover:text-blue-200 transition">Analytics</a>
            <a href="#settings" className="hover:text-blue-200 transition">Settings</a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <a href="#dashboard" className="block py-2 hover:text-blue-200 transition">Dashboard</a>
            <a href="#customers" className="block py-2 hover:text-blue-200 transition">Customers</a>
            <a href="#analytics" className="block py-2 hover:text-blue-200 transition">Analytics</a>
            <a href="#settings" className="block py-2 hover:text-blue-200 transition">Settings</a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
