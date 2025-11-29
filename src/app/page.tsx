'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { ShoppingCart } from '../components/ShoppingCart';
import { FilterSidebar } from '../components/FilterSidebar';
import { ProductDetail } from '../components/ProductDetail';
import { Checkout } from '../components/Checkout';
import { AuthModal } from '../components/AuthModal';
import { UserProfile } from '../components/UserProfile';
import { DeveloperPage } from '../components/DeveloperPage';
import { Product, CartItem } from '../types';
import { CheckCircle } from 'lucide-react';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Running Shoes',
    price: 129.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1758702701300-372126112cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2NDMxNTkwOHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Footwear',
    rating: 4.8,
    badge: 'Sale'
  },
  {
    id: 2,
    name: 'Wireless Headphones Pro',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzY0MzEyNDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.9,
    badge: 'New'
  },
  {
    id: 3,
    name: 'Urban Backpack',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1756037020548-add7922c8e11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYWNrcGFja3xlbnwxfHx8fDE3NjQzNjc0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    rating: 4.6,
    badge: 'Sale'
  },
  {
    id: 4,
    name: 'Smart Watch Elite',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNofGVufDF8fHx8MTc2NDM0OTY5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.7,
    badge: 'New'
  },
  {
    id: 5,
    name: 'Designer Sunglasses',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1663585703603-9be01a72a62a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5nbGFzc2VzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjQzMjk4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    rating: 4.5
  },
  {
    id: 6,
    name: 'Ultra Thin Laptop',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjQzNTY3NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.9,
    badge: 'New'
  },
  {
    id: 7,
    name: 'Professional Camera',
    price: 899.99,
    originalPrice: 1099.99,
    image: 'https://images.unsplash.com/photo-1579535984712-92fffbbaa266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjQyNzg3MTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.8,
    badge: 'Sale'
  },
  {
    id: 8,
    name: 'Leather Jacket',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1610902209080-8863566e17c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGphY2tldHxlbnwxfHx8fDE3NjQzMDc2NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Fashion',
    rating: 4.7
  }
];

interface UserData {
  name: string;
  email: string;
  orderHistory: CartItem[][];
}

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  
  // User authentication state
  const [user, setUser] = useState<UserData | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [developerPageOpen, setDeveloperPageOpen] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0));
        break;
      default:
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, priceRange, sortBy]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setShowCheckout(true);
  };

  const handleCompleteOrder = () => {
    // Add order to user's history
    if (user) {
      setUser({
        ...user,
        orderHistory: [...user.orderHistory, [...cartItems]]
      });
    }
    
    setShowCheckout(false);
    setOrderComplete(true);
    setCartItems([]);
    setTimeout(() => {
      setOrderComplete(false);
    }, 5000);
  };

  const handleLogin = (email: string, name: string) => {
    setUser({
      name,
      email,
      orderHistory: []
    });
    setAuthModalOpen(false);
  };

  const handleProfileClick = () => {
    if (user) {
      setProfileOpen(true);
    } else {
      setAuthModalOpen(true);
    }
  };

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (showCheckout) {
    return (
      <Checkout
        items={cartItems}
        onBack={() => {
          setShowCheckout(false);
          setCartOpen(true);
        }}
        onComplete={handleCompleteOrder}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItemsCount={cartItemsCount}
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onProfileClick={handleProfileClick}
        onDeveloperClick={() => setDeveloperPageOpen(true)}
        isLoggedIn={!!user}
        userName={user?.name}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-2xl p-8 md:p-12 mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-4">
            Discover Your Style
          </h1>
          <p className="text-gray-300 text-lg mb-6 max-w-2xl">
            Shop the latest trends in fashion, electronics, and accessories. Premium quality, unbeatable prices.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </motion.button>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Showing {filteredProducts.length} products
              </p>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence>
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onClick={setSelectedProduct}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-gray-500 text-lg">No products found</p>
                <p className="text-gray-400">Try adjusting your filters</p>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <ShoppingCart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      <ProductDetail
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={handleLogin}
      />

      {user && (
        <UserProfile
          isOpen={profileOpen}
          onClose={() => setProfileOpen(false)}
          user={user}
        />
      )}

      <DeveloperPage
        isOpen={developerPageOpen}
        onClose={() => setDeveloperPageOpen(false)}
      />

      {/* Order Complete Toast */}
      <AnimatePresence>
        {orderComplete && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 z-50"
          >
            <CheckCircle className="w-6 h-6" />
            <div>
              <p className="font-semibold">Order Complete!</p>
              <p className="text-sm text-green-100">Thank you for your purchase</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
