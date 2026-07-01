"use client";

import React from 'react';
import Link from 'next/link';
// import Image from 'next/image';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const addToCart = useStore((state) => state.addToCart);

  const mainImage = product.images.find(img => img.isMain)?.url || product.images[0]?.url;
  const discount = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : 0;

  return (
    <div className="group bg-card rounded-xl border overflow-hidden transition-all hover:shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={mainImage}
          alt={product.name}

          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {product.isNewArrival && (
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-bold">New</Badge>
          )}
          {discount > 0 && (
            <Badge variant="destructive" className="font-bold">-{discount}%</Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Link href={`/product/${product.slug}`}>
            <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
          <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors h-10">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-2">
          <div className="flex flex-col">
            <span className="font-bold text-lg">
              ₦{product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ₦{product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>
          <Button
            size="sm"
            variant="outline"
            className="rounded-full hover:bg-primary hover:text-primary-foreground"
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
