"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  MapPin,
  Phone,
  ShoppingBag,
  ChevronRight,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useStore } from '@/lib/store';

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser, orders } = useStore();

  if (!user) {
    if (typeof window !== 'undefined') {
      router.push('/login');
    }
    return null;
  }

  const handleLogout = () => {
    setUser(null);
    router.push('/');
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      shipped: 'bg-blue-100 text-blue-800',
    };
    return <Badge className={variants[status] || 'bg-muted text-muted-foreground'}>{status.toUpperCase()}</Badge>;
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/20 pb-20">
        {/* Header Profile Section */}
        <div className="bg-white border-b py-12 mb-8">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
            <Avatar className="h-24 w-24 border-4 border-primary/10">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-bold">
                {user.fullName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left space-y-2">
              <h1 className="text-3xl font-bold">{user.fullName}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-muted-foreground">
                <span className="flex items-center gap-1"><User className="h-4 w-4" /> {user.email}</span>
                {user.phoneNumber && <span className="flex items-center gap-1"><Phone className="h-4 w-4" /> {user.phoneNumber}</span>}
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="rounded-full">
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </Button>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <Tabs defaultValue="orders" className="space-y-8">
            <TabsList className="bg-white border p-1 rounded-full w-full max-w-md mx-auto flex">
              <TabsTrigger value="orders" className="flex-1 rounded-full">My Orders</TabsTrigger>
              <TabsTrigger value="wishlist" className="flex-1 rounded-full">Wishlist</TabsTrigger>
              <TabsTrigger value="profile" className="flex-1 rounded-full">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <Card key={order.id} className="overflow-hidden border-none shadow-sm">
                      <CardHeader className="bg-muted/30 pb-4">
                        <div className="flex flex-col md:flex-row justify-between gap-4">
                          <div className="space-y-1">
                            <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                            <CardDescription className="flex items-center gap-2">
                              <Clock className="h-3 w-3" /> Placed on {new Date(order.createdAt).toLocaleDateString()}
                            </CardDescription>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">Total Amount</p>
                              <p className="font-bold">₦{order.totalAmount.toLocaleString()}</p>
                            </div>
                            {getStatusBadge(order.status)}
                            <Button size="sm" variant="outline">View Details</Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="flex gap-4 overflow-x-auto pb-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="relative h-16 w-16 rounded border bg-muted shrink-0 overflow-hidden">
                              <img
                                src={item.product?.images[0].url || ""}
                                alt={item.product?.name || ""}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-20 bg-white rounded-3xl border">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-bold">No orders yet</h3>
                    <p className="text-muted-foreground mb-6">Start shopping to see your orders here.</p>
                    <Link href="/shop">
                      <Button className="rounded-full">Go to Shop</Button>
                    </Link>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="wishlist">
              <div className="text-center py-20 bg-white rounded-3xl border">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold">Your wishlist is empty</h3>
                <p className="text-muted-foreground">Save items you like for later.</p>
              </div>
            </TabsContent>

            <TabsContent value="profile" className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name</label>
                      <input
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        defaultValue={user.fullName}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email Address</label>
                      <input
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        defaultValue={user.email}
                        disabled
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number</label>
                      <input
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        defaultValue={user.phoneNumber || "+234"}
                      />
                    </div>
                  </div>
                  <Button className="rounded-full">Save Changes</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Default Address</CardTitle>
                  <CardDescription>Manage your shipping address</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-start gap-3 p-4 border rounded-xl bg-muted/30">
                     <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                     <div>
                       <p className="font-bold">Home Address</p>
                       <p className="text-sm text-muted-foreground leading-relaxed">
                         {user.address || "No address saved yet."}
                       </p>
                     </div>
                   </div>
                   <Button variant="outline" className="w-full rounded-full">Add New Address</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
