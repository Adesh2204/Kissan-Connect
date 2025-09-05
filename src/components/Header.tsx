import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe, Wheat } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Features', href: '/features' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'HI', name: 'हिंदी' },
    { code: 'PA', name: 'ਪੰਜਾਬੀ' },
    { code: 'KA', name: 'ಕನ್ನಡ' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 gradient-hero shadow-elegant">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="relative">
              <Wheat className="h-8 w-8 text-white float-animation" />
            </div>
            <div className="text-white">
              <h1 className="text-xl font-bold">Kisaan Connect</h1>
              <p className="text-xs text-white/80">AI Farming Companion</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-white hover:text-white/80 transition-colors duration-300 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Side - Language Selector */}
          <div className="hidden md:block">
            <div className="relative group">
              <button className="flex items-center space-x-2 text-white hover:text-white/80 transition-colors">
                <Globe className="h-4 w-4" />
                <span className="text-sm font-medium">EN</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-2xl shadow-elegant opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted first:rounded-t-2xl last:rounded-b-2xl transition-colors"
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-white/80 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block text-white hover:text-white/80 transition-colors duration-300 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/20 space-y-3">
              <div className="flex items-center space-x-2 text-white">
                <Globe className="h-4 w-4" />
                <span className="text-sm">Language: English</span>
              </div>
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                <Button variant="warm" size="sm" className="w-full font-semibold">
                  Try Dashboard
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;