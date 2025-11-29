import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../types';
import { useState } from 'react';

interface ProductDetailProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({ product, isOpen, onClose, onAddToCart }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  if (!product) return null;

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-4 md:inset-10 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="h-full overflow-y-auto">
              <div className="grid md:grid-cols-2 gap-8 p-6 md:p-10">
                {/* Image Section */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="absolute top-0 right-0 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>

                  <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col">
                  <div className="flex-1">
                    <p className="text-gray-500 mb-2">{product.category}</p>
                    <h1 className="text-gray-900 text-3xl mb-4">{product.name}</h1>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-6">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-gray-600">{product.rating}</span>
                      <span className="text-gray-400">·</span>
                      <span className="text-gray-600">128 reviews</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-gray-900 text-3xl">${product.price}</span>
                      {product.originalPrice && (
                        <>
                          <span className="text-gray-400 line-through text-xl">
                            ${product.originalPrice}
                          </span>
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                            Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                          </span>
                        </>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {product.description || `Experience premium quality with the ${product.name}. Crafted with attention to detail and designed for those who appreciate excellence.`}
                    </p>

                    {/* Size Selection */}
                    <div className="mb-6">
                      <h3 className="text-gray-900 mb-3">Select Size</h3>
                      <div className="flex gap-2">
                        {sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-4 py-2 rounded-lg border-2 transition-all ${
                              selectedSize === size
                                ? 'border-gray-900 bg-gray-900 text-white'
                                : 'border-gray-300 hover:border-gray-400'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="mb-8">
                      <h3 className="text-gray-900 mb-3">Quantity</h3>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          -
                        </button>
                        <span className="px-6">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mb-8">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          for (let i = 0; i < quantity; i++) {
                            onAddToCart(product);
                          }
                        }}
                        className="flex-1 bg-gray-900 text-white py-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="p-4 border-2 border-gray-300 rounded-lg hover:border-red-500 hover:text-red-500 transition-colors"
                      >
                        <Heart className="w-5 h-5" />
                      </motion.button>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                      <div className="flex flex-col items-center text-center gap-2">
                        <Truck className="w-6 h-6 text-gray-900" />
                        <p className="text-gray-600 text-sm">Free Shipping</p>
                      </div>
                      <div className="flex flex-col items-center text-center gap-2">
                        <Shield className="w-6 h-6 text-gray-900" />
                        <p className="text-gray-600 text-sm">Secure Payment</p>
                      </div>
                      <div className="flex flex-col items-center text-center gap-2">
                        <RotateCcw className="w-6 h-6 text-gray-900" />
                        <p className="text-gray-600 text-sm">Easy Returns</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
