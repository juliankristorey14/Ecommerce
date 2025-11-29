import { Search, ShoppingCart, Menu, X, User, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onProfileClick: () => void;
  onDeveloperClick: () => void;
  isLoggedIn: boolean;
  userName?: string;
}

export function Header({ 
  cartItemsCount, 
  onCartClick, 
  searchQuery, 
  onSearchChange,
  onProfileClick,
  onDeveloperClick,
  isLoggedIn,
  userName
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-lg bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h1 className="text-2xl text-gray-900">LUXE</h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">New Arrivals</a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Men</a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Women</a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Accessories</a>
            <button 
              onClick={onDeveloperClick}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <Code className="w-4 h-4" />
              Developer
            </button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md ml-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>
          </div>

          {/* Cart and User Actions */}
          <div className="flex items-center gap-2">
            {/* User Profile Button */}
            {isLoggedIn ? (
              <motion.button
                onClick={onProfileClick}
                className="hidden md:flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5 text-gray-900" />
                <span className="text-gray-900 text-sm">{userName}</span>
              </motion.button>
            ) : (
              <motion.button
                onClick={onProfileClick}
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign In
              </motion.button>
            )}

            {/* Cart Button */}
            <motion.button
              onClick={onCartClick}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6 text-gray-900" />
              <AnimatePresence>
                {cartItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-gray-200 bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2">New Arrivals</a>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2">Men</a>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2">Women</a>
              <a href="#" className="block text-gray-700 hover:text-gray-900 py-2">Accessories</a>
              <button 
                onClick={onDeveloperClick}
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 py-2 w-full"
              >
                <Code className="w-4 h-4" />
                Developer
              </button>
              {isLoggedIn ? (
                <button 
                  onClick={onProfileClick}
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 py-2 w-full"
                >
                  <User className="w-4 h-4" />
                  {userName}
                </button>
              ) : (
                <button 
                  onClick={onProfileClick}
                  className="block text-gray-700 hover:text-gray-900 py-2 w-full text-left"
                >
                  Sign In
                </button>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
