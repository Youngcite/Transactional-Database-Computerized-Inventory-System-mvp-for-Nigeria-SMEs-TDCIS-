"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import Logo from './Logo';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cart = useStore((state) => state.cart);
  const user = useStore((state) => state.user);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">Home</Link>
            <Link href="/shop" className="text-sm font-medium transition-colors hover:text-primary">Shop</Link>
            <Link href="/categories" className="text-sm font-medium transition-colors hover:text-primary">Categories</Link>
            <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">About Us</Link>
          </div>

          {/* Icons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <Search className="h-5 w-5" />
            </button>
            {/* Wishlist deferred to Phase 2 */}
            {/* <Link href="/wishlist" className="p-2 hover:bg-accent rounded-full transition-colors">
              <Heart className="h-5 w-5" />
            </Link> */}
            <Link href="/cart" className="p-2 hover:bg-accent rounded-full transition-colors relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <Link href="/dashboard">
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>My Account</span>
                </Button>
              </Link>
            ) : (
              <Link href="/login">
                <Button size="sm">Login</Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-4">
            <Link href="/cart" className="p-2 relative">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t bg-background p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <Link href="/" className="block py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/shop" className="block py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link href="/categories" className="block py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>Categories</Link>
          <Link href="/about" className="block py-2 text-base font-medium" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <div className="pt-4 border-t space-y-4">
            <Link href="/login" className="block w-full" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full">Login / Register</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
