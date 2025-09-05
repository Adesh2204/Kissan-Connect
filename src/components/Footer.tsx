import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Wheat, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import loadable from '@loadable/component';

// Dynamically import the MapView component with no SSR
const MapView = loadable(() => import('@/components/MapView'), {
  fallback: <div className="w-full h-96 bg-gray-200 animate-pulse rounded-lg"></div>,
});

const Footer = () => {
  const footerSections = [
    {
      title: 'Features',
      links: [
        'Disease Detection',
        'Government Schemes',
        'Market Analysis',
        'Water Calculator'
      ]
    },
    {
      title: 'Company',
      links: [
        'About Us',
        'Our Team',
        'Careers'
      ]
    }
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Stay Updated with <span className="text-gradient-hero">Agricultural Insights</span>
            </h3>
            <p className="text-white/80 max-w-2xl mx-auto">
              Get the latest updates on crop prices, weather alerts, and new AI features 
              delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-primary"
              />
              <Button variant="warm" className="shrink-0">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Wheat className="h-8 w-8 text-primary float-animation" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Kisaan Connect</h2>
                <p className="text-sm text-white/60">AI Farming Companion</p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed">
              Empowering farmers with AI-powered solutions for smarter, 
              more sustainable agriculture across India.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-white/80">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm">support@kisaanconnect.ai</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm">+91 1800-KISAAN</span>
              </div>
              <div className="flex items-start space-x-3 text-white/80">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm">Manipal University Jaipur,<br/>Dehmi Kalan, Jaipur,<br/>Rajasthan 303007</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-2 grid sm:grid-cols-3 gap-8">
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-4">
                <h3 className="text-lg font-semibold">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link}>
                      <span className="text-white/70 cursor-default">
                        {link}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Map View */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-lg font-semibold">Our Location</h3>
            <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
              <MapView />
            </div>
            <p className="text-sm text-white/80">
              Visit us at Manipal University Jaipur for a demo of our AI farming solutions.
            </p>
            <div className="flex items-center space-x-2 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Dehmi Kalan, Jaipur, Rajasthan 303007</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm text-white/60 text-center sm:text-left">
              © 2024 Kisaan Connect. All rights reserved. Built with ❤️ for Indian farmers.
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-white/60">
              <span className="cursor-default">Privacy Policy</span>
              <span className="cursor-default">Terms of Service</span>
              <span className="cursor-default">Cookie Policy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;