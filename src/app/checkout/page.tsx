"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  CreditCard,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Building2,
  MessageCircle,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useStore } from '@/lib/store';
import { Order } from '@/types';

const SHIPPING_RATES: Record<string, number> = {
  'Lagos': 2500,
  'Abuja': 5000,
  'Port Harcourt': 5000,
  'Other States': 7000
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart, addOrder, user } = useStore();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank_transfer' | 'whatsapp'>('card');

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const [formData, setFormData] = useState({
    email: user?.email || '',
    fullName: user?.fullName || '',
    phone: user?.phoneNumber || '',
    address: user?.address || '',
    city: '',
    state: 'Lagos',
  });

  const shippingFee = subtotal > 100000 ? 0 : (SHIPPING_RATES[formData.state] || SHIPPING_RATES['Other States']);
  const total = subtotal + shippingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      customerId: user?.id || 'guest',
      customerEmail: formData.email,
      customerName: formData.fullName,
      status: 'pending',
      totalAmount: total,
      shippingAddress: formData.address,
      shippingCity: formData.city,
      shippingState: formData.state,
      shippingPhone: formData.phone,
      paymentMethod: paymentMethod,
      paymentStatus: 'pending',
      items: cart.map(item => ({
        id: Math.random().toString(),
        orderId: '',
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.product.price,
        totalPrice: item.product.price * item.quantity,
        product: item.product
      })),
      createdAt: new Date().toISOString(),
    };

    if (paymentMethod === 'whatsapp') {
      const itemsList = cart.map(item => `${item.product.name} (x${item.quantity})`).join(', ');
      const message = `Hello Hikmaz Family Essentials! I'd like to place an order:\n\nOrder ID: ${newOrder.id}\nItems: ${itemsList}\nTotal: ₦${total.toLocaleString()}\nAddress: ${formData.address}, ${formData.city}, ${formData.state}\n\nPayment Method: WhatsApp Checkout`;
      window.open(`https://wa.me/2348000000000?text=${encodeURIComponent(message)}`, '_blank');
    }

    addOrder(newOrder);
    clearCart();
    setStep(3);
  };

  if (step === 3) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center p-4 text-center">
          <div className="bg-green-100 p-6 rounded-full mb-6">
            <CheckCircle2 className="h-16 w-16 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Order Received!</h1>
          <p className="text-muted-foreground mb-4 max-w-md">
            Thank you for shopping with Hikmaz Family Essentials.
            {paymentMethod === 'bank_transfer' && " Please complete your bank transfer using the details provided below."}
          </p>

          {paymentMethod === 'bank_transfer' && (
            <div className="bg-muted/50 p-6 rounded-2xl mb-8 text-left w-full max-w-md">
              <h3 className="font-bold mb-2">Bank Transfer Details</h3>
              <p className="text-sm">Bank: **GTBank**</p>
              <p className="text-sm">Account Number: **0123456789**</p>
              <p className="text-sm">Account Name: **Hikmaz Family Essentials**</p>
              <p className="text-xs mt-2 text-primary font-medium">Please use your Order ID as reference.</p>
            </div>
          )}

          <div className="flex gap-4">
            <Link href="/shop">
              <Button variant="outline" className="rounded-full">Continue Shopping</Button>
            </Link>
            <Link href={user ? "/dashboard" : "/"}>
              <Button className="rounded-full">{user ? "View My Orders" : "Back to Home"}</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="p-2 hover:bg-muted rounded-full transition-colors">
            <ChevronLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Progress */}
            <div className="flex items-center gap-4">
              <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-sm ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>1</div>
              <div className="h-px flex-1 bg-muted"></div>
              <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-sm ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>2</div>
            </div>

            {step === 1 ? (
              <form onSubmit={handleSubmitShipping} className="space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" /> Delivery Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input name="email" type="email" required value={formData.email} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input name="fullName" required value={formData.fullName} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input name="phone" required value={formData.phone} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Detailed Address</label>
                    <Input name="address" required value={formData.address} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">City</label>
                    <Input name="city" required value={formData.city} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">State</label>
                    <select
                      name="state"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      value={formData.state}
                      onChange={handleInputChange}
                    >
                      {Object.keys(SHIPPING_RATES).map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {!user && (
                  <div className="p-4 bg-muted/50 rounded-xl flex items-start gap-3">
                    <Info className="h-5 w-5 text-primary shrink-0" />
                    <p className="text-sm">You are checking out as a <strong>Guest</strong>. Want to save your details for next time? <Link href="/login" className="text-primary font-bold">Login here</Link></p>
                  </div>
                )}
                <Button type="submit" className="w-full h-12 rounded-full">Continue to Payment</Button>
              </form>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-right duration-300">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" /> Payment Method
                </h2>

                <div className="space-y-4">
                  {/* Card Option */}
                  <div
                    className={`p-6 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'bg-primary/5 border-primary shadow-sm' : 'bg-white'}`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <CreditCard className={`h-5 w-5 ${paymentMethod === 'card' ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="font-bold">Pay with Card / Bank Transfer (Paystack)</span>
                      </div>
                      <div className="h-4 w-4 rounded-full border-2 border-primary flex items-center justify-center">
                        {paymentMethod === 'card' && <div className="h-2 w-2 rounded-full bg-primary"></div>}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground ml-8">Secure payment via Paystack. Instant confirmation.</p>
                  </div>

                  {/* Manual Bank Transfer */}
                  <div
                    className={`p-6 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'bank_transfer' ? 'bg-primary/5 border-primary shadow-sm' : 'bg-white'}`}
                    onClick={() => setPaymentMethod('bank_transfer')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Building2 className={`h-5 w-5 ${paymentMethod === 'bank_transfer' ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="font-bold">Manual Bank Transfer</span>
                      </div>
                      <div className="h-4 w-4 rounded-full border-2 border-primary flex items-center justify-center">
                        {paymentMethod === 'bank_transfer' && <div className="h-2 w-2 rounded-full bg-primary"></div>}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground ml-8">Transfer to our account and send proof of payment.</p>
                  </div>

                  {/* WhatsApp Order */}
                  <div
                    className={`p-6 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'whatsapp' ? 'bg-green-50 border-green-500 shadow-sm' : 'bg-white'}`}
                    onClick={() => setPaymentMethod('whatsapp')}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <MessageCircle className={`h-5 w-5 ${paymentMethod === 'whatsapp' ? 'text-green-600' : 'text-muted-foreground'}`} />
                        <span className="font-bold">Order via WhatsApp</span>
                      </div>
                      <div className="h-4 w-4 rounded-full border-2 border-green-500 flex items-center justify-center">
                        {paymentMethod === 'whatsapp' && <div className="h-2 w-2 rounded-full bg-green-500"></div>}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground ml-8">Complete your order through WhatsApp chat.</p>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button variant="outline" className="flex-1 h-12 rounded-full" onClick={() => setStep(1)}>Back</Button>
                  <Button className="flex-[2] h-12 rounded-full" onClick={handlePlaceOrder}>
                    {paymentMethod === 'whatsapp' ? "Finish on WhatsApp" : `Place Order (₦${total.toLocaleString()})`}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-muted/30 p-8 rounded-3xl space-y-6 sticky top-24">
              <h2 className="text-xl font-bold">Order Summary</h2>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-muted-foreground line-clamp-1 flex-1 mr-4">{item.product.name} (x{item.quantity})</span>
                    <span className="font-medium">₦{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Delivery ({formData.state})</span>
                  <span>{shippingFee === 0 ? 'FREE' : `₦${shippingFee.toLocaleString()}`}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">₦{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
