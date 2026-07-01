"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
// import Image from 'next/image';
import { Minus, Plus, ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { products as allProducts } from '@/data/sample-data';
import { useStore } from '@/lib/store';
import { Product } from '@/types';

export default function ProductDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    const foundProduct = allProducts.find(p => p.slug === slug);
    if (foundProduct) {
      setProduct(foundProduct);
      setActiveImage(foundProduct.images.find(img => img.isMain)?.url || foundProduct.images[0]?.url);
    }
  }, [slug]);

  if (!product) {
    return <div>Product not found</div>;
  }

  const similarProducts = allProducts
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const handleWhatsAppOrder = () => {
    const message = `Hello Hikmaz Family Essentials, I would like to order: ${product.name} (Quantity: ${quantity})`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/+2348000000000?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border">
              <img
                src={activeImage}
                alt={product.name}

                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(img.url)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImage === img.url ? 'border-primary' : 'border-transparent'}`}
                >
                  <img src={img.url} alt={product.name} className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{product.sku}</Badge>
                {product.stockQuantity > 0 ? (
                  <Badge className="bg-green-100 text-green-800 border-green-200">In Stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-primary">₦{product.price.toLocaleString()}</span>
                {product.compareAtPrice && (
                  <span className="text-xl text-muted-foreground line-through">₦{product.compareAtPrice.toLocaleString()}</span>
                )}
              </div>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">
              {product.description}
            </p>

            <Separator />

            <div className="space-y-4">
              <span className="font-bold">Quantity</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-full h-12">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:text-primary transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:text-primary transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  className="flex-1 h-12 rounded-full text-lg"
                  onClick={() => addToCart(product, quantity)}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                </Button>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1 h-12 rounded-full border-green-500 text-green-600 hover:bg-green-50" onClick={handleWhatsAppOrder}>
                  <MessageCircle className="mr-2 h-5 w-5" /> Order via WhatsApp
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-primary" />
                <div className="text-sm">
                  <p className="font-bold">Free Shipping</p>
                  <p className="text-muted-foreground">On orders over ₦50,000</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-6 w-6 text-primary" />
                <div className="text-sm">
                  <p className="font-bold">Easy Returns</p>
                  <p className="text-muted-foreground">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <section className="space-y-8">
            <h2 className="text-2xl font-bold">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
