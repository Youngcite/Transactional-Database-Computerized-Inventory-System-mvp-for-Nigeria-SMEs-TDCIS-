# Hikmaz Family Essentials - Documentation

## 🚀 Setup Instructions

### Local Development
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Supabase Integration (Future)
When you are ready to move from mock data to Supabase:
1. Create a new project on [Supabase](https://supabase.com).
2. Copy the contents of `schema.sql` and run it in the Supabase SQL Editor.
3. Update `src/lib/supabase.ts` with your Project URL and Anon Key.
4. Replace the Zustand `persist` store logic with Supabase fetch/subscribe calls.

### Payment Integration
To enable Paystack or Flutterwave:
1. Set the following environment variables in Vercel or your `.env.local`:
   ```
   NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_key_here
   PAYSTACK_SECRET_KEY=your_key_here
   ```
2. The payment module structure is already prepared in `src/app/checkout/page.tsx`.

## 📦 Admin Documentation

### Accessing the Dashboard
- **URL**: `/admin`
- **Login**: Use `admin@hikmaz.com` (currently mocked).

### Inventory Management
The inventory system is inspired by the **TDCIS** research model:
- **Stock Tracking**: Every product has a real-time stock count.
- **Adjustments**: Use the "Adjust Stock" action to log stock-in/stock-out events.
- **Low Stock Alerts**: Automatically highlights products below their threshold in the dashboard.

### Order Fulfillment
1. Orders arrive as "Pending".
2. Admin confirms the order after verifying payment.
3. Update status to "Shipped" when the package is sent.
4. Mark as "Delivered" once the customer receives it.

## 📈 SEO & Marketing
- **Metadata**: Configured in `src/app/layout.tsx`.
- **Sitemap**: Automatically generated at `/sitemap.xml`.
- **WhatsApp**: Integrated directly on product pages for easy ordering.
