# Avora Crafts - Premium Handcraft Marketplace SaaS

A modern, full-featured marketplace platform for buying and selling handcrafted home decor items. Built with Next.js, TypeScript, Supabase, and Stripe.

## 🎯 Features

### Buyer Features
- **Browse & Discover**: Beautiful product showcase with advanced filtering
- **Smart Search**: Search by category, price, materials, and ratings
- **Shopping Cart**: Persistent cart with real-time updates
- **Secure Checkout**: Stripe-powered secure payment processing
- **Order Management**: Track orders, view history, and manage preferences
- **Wishlist**: Save favorite items for later
- **Reviews & Ratings**: Read and write product reviews
- **Buyer Dashboard**: Personal dashboard for orders and settings

### Seller Features
- **Shop Management**: Create and manage your seller shop
- **Product Management**: Add, edit, and delete products with image uploads
- **Analytics Dashboard**: Track sales, revenue, and performance metrics
- **Earnings Management**: View earnings, commission breakdown, and withdrawal options
- **Order Fulfillment**: Manage order status and shipping
- **Seller Verification**: Official verification badge for trusted sellers
- **Rating & Reviews**: Customer feedback management

### Admin Features
- **User Management**: Manage buyers, sellers, and admins
- **Content Moderation**: Review and approve products and reviews
- **Analytics & Reporting**: Platform-wide analytics and metrics
- **Commission Settings**: Configure marketplace commission rates
- **Support Management**: Handle customer support tickets
- **Dispute Resolution**: Manage disputes between buyers and sellers

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript
- **Styling**: Tailwind CSS, Framer Motion for animations
- **State Management**: Zustand
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Image Handling**: Supabase Storage
- **API Client**: Axios
- **UI Components**: Lucide React Icons
- **Notifications**: React Hot Toast

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account
- Stripe account
- PostgreSQL database (via Supabase)

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <repository-url>
cd avora-crafts
npm install
```

### 2. Environment Setup

Create `.env.local` with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_COMMISSION_PERCENTAGE=15
```

### 3. Database Setup

Run migrations in Supabase SQL Editor:

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  role TEXT DEFAULT 'buyer',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT,
  materials TEXT[],
  stock INTEGER DEFAULT 1,
  images TEXT[],
  rating DECIMAL(3, 1) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Orders Table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES users(id),
  seller_id UUID NOT NULL REFERENCES users(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  stripe_payment_id TEXT,
  shipping_address JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Reviews Table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id),
  buyer_id UUID NOT NULL REFERENCES users(id),
  rating INTEGER NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Sellers Table
CREATE TABLE sellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id),
  shop_name TEXT NOT NULL,
  shop_description TEXT,
  shop_logo TEXT,
  verified BOOLEAN DEFAULT FALSE,
  total_sales INTEGER DEFAULT 0,
  total_earnings DECIMAL(12, 2) DEFAULT 0,
  rating DECIMAL(3, 1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Wallets Table
CREATE TABLE wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id),
  balance DECIMAL(12, 2) DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
avora-crafts/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── products/     # Product management
│   │   ├── orders/       # Order management
│   │   └── payments/     # Stripe integration
│   ├── cart/             # Shopping cart page
│   ├── checkout/         # Checkout page
│   ├── shop/             # Product listing
│   ├── dashboard/
│   │   ├── buyer/        # Buyer dashboard
│   │   ├── seller/       # Seller dashboard
│   │   └── admin/        # Admin dashboard
│   └── layout.tsx        # Root layout
├── components/           # Reusable React components
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── product-card.tsx
│   └── filter-sidebar.tsx
├── lib/
│   ├── supabase.ts       # Supabase client
│   ├── stripe.ts         # Stripe client
│   ├── store.ts          # Zustand stores
│   ├── types.ts          # TypeScript types
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🔐 Key Features Implementation

### Payment Processing
- Secure Stripe integration
- PaymentIntent API for PCI compliance
- Webhook handling for payment confirmations
- Commission calculation and automatic payouts

### Authentication
- Supabase Auth with email/password
- Role-based access control (buyer/seller/admin)
- Session management
- Protected API routes

### Product Management
- Multi-image uploads
- Advanced product filtering
- Search with full-text indexing
- Rating and review system

### Order Management
- Order creation and tracking
- Status updates and notifications
- Shipping integration
- Dispute resolution system

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add STRIPE_SECRET_KEY
# ... add other variables
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 📊 Database Indexes

For optimal performance:

```sql
CREATE INDEX idx_products_seller ON products(seller_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_buyer ON orders(buyer_id);
CREATE INDEX idx_orders_seller ON orders(seller_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_reviews_product ON reviews(product_id);
```

## 🔧 Configuration

### Commission Structure
Default: 15% platform commission
Configure in `.env.local`:
```
NEXT_PUBLIC_COMMISSION_PERCENTAGE=15
```

### Payment Settings
- Minimum order: $0.50
- Maximum transaction: $99,999.99
- Supported currencies: USD (extensible)

## 📝 License

MIT License - feel free to use this for commercial projects

## 🤝 Contributing

Contributions welcome! Please follow our code style and testing guidelines.

## 📧 Support

For support, email: support@avoracrafts.com

---

Built with ❤️ for artisans and craft enthusiasts worldwide.
