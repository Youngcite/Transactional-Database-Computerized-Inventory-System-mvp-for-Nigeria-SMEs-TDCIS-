"use client";

import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  Package,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  ArrowUpDown,
  Edit,
  Trash2,
  PlusCircle,
  MinusCircle,
  AlertCircle,
  Download
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/lib/store';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function InventoryPage() {
  const { products, setProducts } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [adjustmentAmount, setAdjustmentAmount] = useState(0);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStockAdjustment = () => {
    if (!selectedProduct) return;

    const updatedProducts = products.map(p => {
      if (p.id === selectedProduct.id) {
        return { ...p, stockQuantity: p.stockQuantity + adjustmentAmount };
      }
      return p;
    });

    setProducts(updatedProducts);
    setIsAdjusting(false);
    setSelectedProduct(null);
    setAdjustmentAmount(0);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'SKU', 'Category', 'Stock Level', 'Price'];
    const rows = filteredProducts.map(p => [
      p.name,
      p.sku,
      p.categoryId,
      p.stockQuantity,
      p.price
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "inventory_report.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Inventory</h1>
            <p className="text-muted-foreground">Manage and export your stock data.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-full" onClick={exportToCSV}>
              <Download className="h-4 w-4 mr-2" /> Export CSV
            </Button>
            <Button className="rounded-full shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4 mr-2" /> Add Product
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-10 h-11 rounded-xl bg-white border-none shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 relative rounded border overflow-hidden shrink-0">
                         <img src={product.images[0]?.url} alt="" className="h-full w-full object-cover" />
                      </div>
                      <span className="line-clamp-1">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-mono">{product.sku}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${product.stockQuantity <= product.lowStockThreshold ? 'text-red-600' : 'text-green-600'}`}>
                        {product.stockQuantity}
                      </span>
                      {product.stockQuantity <= product.lowStockThreshold && (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>₦{product.price.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-xl">
                        <DropdownMenuItem onClick={() => {
                          setSelectedProduct(product);
                          setIsAdjusting(true);
                        }}>
                          <ArrowUpDown className="mr-2 h-4 w-4" /> Adjust Stock
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Stock Adjustment Dialog */}
        <Dialog open={isAdjusting} onOpenChange={setIsAdjusting}>
          <DialogContent className="rounded-3xl max-w-md">
            <DialogHeader>
              <DialogTitle>Adjust Stock</DialogTitle>
              <DialogDescription>
                Modify stock level for {selectedProduct?.name}.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="flex items-center justify-center gap-8">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-2 border-red-100 text-red-600"
                  onClick={() => setAdjustmentAmount(prev => prev - 1)}
                >
                  <MinusCircle className="h-6 w-6" />
                </Button>
                <div className="text-center">
                  <span className="text-4xl font-bold">{adjustmentAmount}</span>
                  <p className="text-xs text-muted-foreground">Adjust by</p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-2 border-green-100 text-green-600"
                  onClick={() => setAdjustmentAmount(prev => prev + 1)}
                >
                  <PlusCircle className="h-6 w-6" />
                </Button>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="rounded-full" onClick={() => setIsAdjusting(false)}>Cancel</Button>
              <Button className="rounded-full" onClick={handleStockAdjustment}>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
