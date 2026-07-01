"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
// import Image from 'next/image';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, HeadphonesIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product/ProductCard';
import { categories as sampleCategories, products as sampleProducts } from '@/data/sample-data';
import { useStore } from '@/lib/store';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Home() {
  const setProducts = useStore((state) => state.setProducts);
  const setCategories = useStore((state) => state.setCategories);

  useEffect(() => {
    setProducts(sampleProducts);
    setCategories(sampleCategories);
  }, [setProducts, setCategories]);

  const featuredProducts = sampleProducts.filter(p => p.isFeatured).slice(0, 4);
  const newArrivals = sampleProducts.filter(p => p.isNewArrival).slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1544126592-807daf21565c?w=1600&q=80"
              alt="Hero Background"

              className="object-cover brightness-75"

            />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl text-white space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Everything Your Family Needs, <span className="text-accent">All in One Place.</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90">
                Premium baby essentials, maternity products, and fashion items for the whole family at affordable prices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/shop">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-bold">
                    Shop Now <ShoppingBag className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto h-14 px-8 text-lg font-bold">
                    Browse Categories
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-muted/50 border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold">Fast Delivery</h3>
                  <p className="text-sm text-muted-foreground">Prompt delivery across Nigeria</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold">Secure Payment</h3>
                  <p className="text-sm text-muted-foreground">100% secure online transactions</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <HeadphonesIcon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold">24/7 Support</h3>
                  <p className="text-sm text-muted-foreground">Dedicated family care support</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
                <p className="text-muted-foreground">Discover our wide range of essentials</p>
              </div>
              <Link href="/categories" className="text-primary font-medium flex items-center hover:underline">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {sampleCategories.slice(0, 6).map((category) => (
                <Link key={category.id} href={`/shop?category=${category.slug}`} className="group block text-center">
                  <div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all">
                    <img
                      src={category.imageUrl || ""}
                      alt={category.name}

                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-medium text-sm group-hover:text-primary transition-colors">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Handpicked quality items that our customers love. Perfect for you and your family.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-primary rounded-3xl p-12 text-primary-foreground text-center space-y-6">
              <h2 className="text-3xl font-bold">Join the Hikmaz Family</h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto">
                Subscribe to our newsletter to receive updates on new arrivals, special offers, and parenting tips.
              </p>
              <div className="max-w-md mx-auto flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-full px-6 py-3 text-foreground border-none outline-none"
                />
                <Button variant="secondary" className="rounded-full px-8">Subscribe</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
