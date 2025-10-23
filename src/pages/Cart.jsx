import React, { useState } from 'react';
import { ChevronRight, Minus, Plus, Trash2, Tag, ArrowRight } from 'lucide-react';
import { useCart } from './CartContext'; // Importer le hook

const CartItem = ({ id, image, title, price, quantity, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 p-4 border-b">
      <div className="flex-shrink-0 w-24 h-24 overflow-hidden bg-gray-100 rounded-lg">
        <img src={image} alt={title} className="object-contain w-full h-full" />
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="mb-1 text-base font-bold">{title}</h3>
            <p className="text-sm text-gray-600">ID produit : {id}</p>
          </div>
          <button 
            onClick={() => onRemove(id)} 
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold">${price.toFixed(2)}</span>
          <div className="flex items-center px-3 py-1 bg-gray-100 rounded-full">
            <button
              onClick={() => onUpdateQuantity(id, quantity - 1)}
              className="p-1 rounded hover:bg-gray-200"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-4 text-sm font-medium">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(id, quantity + 1)}
              className="p-1 rounded hover:bg-gray-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ShoppingCartPage() {
  const [promoCode, setPromoCode] = useState('');
  const { cartItems, updateQuantity, removeFromCart } = useCart(); // Utiliser le contexte

  // Calculs
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = Math.round(subtotal * 0.20);
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  return (
    <div className="min-h-screen bg-white">
      <div className="px-4 py-4 mx-auto max-w-7xl">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-black">Cart</span>
        </div>
      </div>

      <div className="px-4 py-8 mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-black">YOUR CART</h1>
        
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden border rounded-lg">
              {cartItems.length === 0 ? (
                <p className="py-6 text-center text-gray-500">Your cart is empty.</p>
              ) : (
                cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    {...item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="p-6 border rounded-lg">
              <h2 className="mb-6 text-xl font-bold">Order Summary</h2>
              
              <div className="mb-6 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Discount (-20%)</span>
                  <span className="font-semibold text-red-500">-${discount}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-black">${deliveryFee}</span>
                </div>
              </div>

              <div className="pt-4 mb-6 border-t">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex gap-2">
                  <div className="flex items-center flex-1 gap-2 px-4 py-3 bg-gray-100 rounded-full">
                    <Tag className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Add promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full text-sm bg-transparent border-none outline-none"
                    />
                  </div>
                  <button className="px-6 py-3 font-medium text-white transition-colors bg-black rounded-full hover:bg-gray-800">
                    Apply
                  </button>
                </div>
              </div>

              <button className="flex items-center justify-center w-full gap-2 py-4 font-medium text-white transition-colors bg-black rounded-full hover:bg-gray-800">
                Go to Checkout
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}