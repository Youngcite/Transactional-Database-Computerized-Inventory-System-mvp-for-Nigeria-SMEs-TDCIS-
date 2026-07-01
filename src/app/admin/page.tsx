"use client";

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  BarChart3,
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStore } from '@/lib/store';

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <Card className="border-none shadow-sm">
    <CardContent className="p-6">
      <div className="flex justify-between items-start">
        <div className="space-y-4">
          <div className="p-3 bg-muted rounded-2xl w-fit">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <h3 className="text-3xl font-bold">{value}</h3>
          </div>
          <div className={cn("flex items-center text-sm font-medium", trend === 'up' ? "text-green-600" : "text-red-600")}>
            {trend === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            {change}% <span className="text-muted-foreground ml-1 font-normal">vs last month</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const { products, orders } = useStore();

  const totalSales = orders.reduce((acc, order) => acc + order.totalAmount, 0);
  const totalOrders = orders.length;
  const lowStockProducts = products.filter(p => p.stockQuantity <= p.lowStockThreshold).length;

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of Hikmaz Family Essentials performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Revenue"
            value={`₦${totalSales.toLocaleString()}`}
            change="12.5"
            icon={TrendingUp}
            trend="up"
          />
          <StatCard
            title="Total Orders"
            value={totalOrders}
            change="5.2"
            icon={ShoppingCart}
            trend="up"
          />
          <StatCard
            title="Products"
            value={products.length}
            change="0.0"
            icon={Package}
            trend="up"
          />
          <StatCard
            title="Low Stock Alert"
            value={lowStockProducts}
            change="8.1"
            icon={BarChart3}
            trend="down"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-muted rounded-full flex items-center justify-center font-bold text-xs text-primary">
                        {order.id.split('-')[1].substring(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold">Order #{order.id}</p>
                        <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₦{order.totalAmount.toLocaleString()}</p>
                      <Badge variant="outline" className="text-[10px] h-5">{order.status}</Badge>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && <p className="text-center text-muted-foreground py-10">No recent orders.</p>}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Inventory Quick View</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-6">
                 {products.slice(0, 5).map((product) => (
                   <div key={product.id} className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                       <div className="h-10 w-10 relative rounded border overflow-hidden">
                         <img src={product.images[0].url} alt="" className="object-cover" />
                       </div>
                       <div>
                         <p className="font-bold text-sm line-clamp-1">{product.name}</p>
                         <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                       </div>
                     </div>
                     <div className="text-right">
                       <p className={cn("font-bold", product.stockQuantity <= product.lowStockThreshold ? "text-red-600" : "text-green-600")}>
                         {product.stockQuantity} in stock
                       </p>
                       <p className="text-[10px] text-muted-foreground">Threshold: {product.lowStockThreshold}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

import { Badge } from '@/components/ui/badge';
// import Image from 'next/image';
