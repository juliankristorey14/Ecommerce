import { motion, AnimatePresence } from 'motion/react';
import { X, User, ShoppingBag, Package, MapPin, CreditCard } from 'lucide-react';
import { CartItem } from '../types';

interface UserData {
  name: string;
  email: string;
  orderHistory: CartItem[][];
}

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserData;
}

export function UserProfile({ isOpen, onClose, user }: UserProfileProps) {
  const totalOrders = user.orderHistory.length;
  const totalSpent = user.orderHistory.reduce((sum, order) => {
    return sum + order.reduce((orderSum, item) => orderSum + item.price * item.quantity, 0);
  }, 0);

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

          {/* Profile Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-700 text-white p-6">
              <button
                onClick={onClose}
                className="mb-4 p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl mb-1">{user.name}</h2>
                  <p className="text-gray-300 text-sm">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 p-6 border-b border-gray-200">
              <div className="bg-gray-50 p-4 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-gray-900 mb-2" />
                <p className="text-gray-500 text-sm">Total Orders</p>
                <p className="text-gray-900 text-2xl">{totalOrders}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <Package className="w-6 h-6 text-gray-900 mb-2" />
                <p className="text-gray-500 text-sm">Total Spent</p>
                <p className="text-gray-900 text-2xl">${totalSpent.toFixed(0)}</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Manage Addresses</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left">
                  <CreditCard className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Payment Methods</span>
                </button>
              </div>
            </div>

            {/* Order History */}
            <div className="p-6">
              <h3 className="text-gray-900 mb-4">Order History</h3>
              {user.orderHistory.length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No orders yet</p>
                  <p className="text-gray-400 text-sm">Start shopping to see your orders here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {user.orderHistory.map((order, index) => {
                    const orderTotal = order.reduce(
                      (sum, item) => sum + item.price * item.quantity,
                      0
                    );
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-50 p-4 rounded-lg"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="text-gray-900">Order #{1000 + index}</p>
                            <p className="text-gray-500 text-sm">
                              {order.length} item{order.length > 1 ? 's' : ''}
                            </p>
                          </div>
                          <p className="text-gray-900">${orderTotal.toFixed(2)}</p>
                        </div>
                        <div className="flex gap-2">
                          {order.slice(0, 3).map((item) => (
                            <img
                              key={item.id}
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded"
                            />
                          ))}
                          {order.length > 3 && (
                            <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-gray-600 text-sm">
                              +{order.length - 3}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
