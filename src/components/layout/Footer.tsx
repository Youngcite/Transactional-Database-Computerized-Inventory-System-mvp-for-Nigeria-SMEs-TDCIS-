import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Globe, Share2, Info } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-muted pt-16 pb-8 border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Logo className="h-12 w-auto" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Hikmaz Family Essentials provides quality products for women, babies, children, and families at affordable prices. Your one-stop shop for family care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-background hover:bg-primary hover:text-primary-foreground rounded-full transition-all">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-background hover:bg-primary hover:text-primary-foreground rounded-full transition-all">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-background hover:bg-primary hover:text-primary-foreground rounded-full transition-all">
                <Info className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/shop" className="text-muted-foreground hover:text-primary text-sm transition-colors">Shop All Products</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary text-sm transition-colors">Categories</Link></li>
              <li><Link href="/new-arrivals" className="text-muted-foreground hover:text-primary text-sm transition-colors">New Arrivals</Link></li>
              <li><Link href="/best-sellers" className="text-muted-foreground hover:text-primary text-sm transition-colors">Best Sellers</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-6">Customer Service</h3>
            <ul className="space-y-4">
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary text-sm transition-colors">Contact Us</Link></li>
              <li><Link href="/shipping" className="text-muted-foreground hover:text-primary text-sm transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/returns" className="text-muted-foreground hover:text-primary text-sm transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary text-sm transition-colors">FAQ</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary text-sm transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Business Street, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+234 800 000 0000</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>hello@hikmaz.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-16 pt-8 text-center">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Hikmaz Family Essentials. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
