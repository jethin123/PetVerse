import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import {
  ShoppingBag,
  Star,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  X,
  CreditCard,
} from 'lucide-react';

export const PetShopPage: React.FC = () => {
  const { products, cart, addToCart, removeFromCart, clearCart, selectedPet, addToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'food', label: 'Food & Nutrition' },
    { id: 'healthcare', label: 'Health & Supplements' },
    { id: 'accessories', label: 'Tags & Collars' },
    { id: 'grooming', label: 'Grooming & Hygiene' },
    { id: 'toys', label: 'Toys & Enrichment' },
  ];

  const filtered = products.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setCartDrawerOpen(false);
      addToast('success', 'Order Placed! 📦', 'Your Petverse items are being prepared for rapid dispatch.');
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center space-x-1.5 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-1">
            <ShoppingBag className="w-4 h-4" />
            <span>Petverse Curated Marketplace</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Veterinary Approved Nutrition & Supplies
          </h1>
          <p className="text-xs text-slate-500">
            Tailored recommendations calibrated for {selectedPet?.name || 'your pet'}'s breed and wellness score.
          </p>
        </div>

        <button
          onClick={() => setCartDrawerOpen(true)}
          className="relative px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-2 self-start sm:self-auto"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>My Basket (${cartTotal.toFixed(2)})</span>
          {cart.length > 0 && (
            <span className="bg-white text-emerald-800 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
              {cart.reduce((a, c) => a + c.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      {/* Personalized Pet Recommendation Banner */}
      {selectedPet && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 border border-emerald-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-emerald-600 text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-emerald-950 block">
                Personalized for {selectedPet.name} ({selectedPet.breed})
              </span>
              <p className="text-emerald-800">
                Products formulated for {selectedPet.species} health, coat condition, and joint wellness.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider hidden sm:inline">
            ✓ Vet Endorsed
          </span>
        </div>
      )}

      {/* Categories */}
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              selectedCategory === cat.id
                ? 'bg-slate-900 text-white font-bold shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((prod) => (
          <div
            key={prod.id}
            className="rounded-3xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between hover:border-emerald-500 transition-all group"
          >
            <div>
              <div className="relative h-44 bg-slate-50 overflow-hidden">
                <img
                  src={prod.photo_url}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 right-2.5 bg-white/95 px-2 py-0.5 rounded-full text-[11px] font-bold text-slate-800 flex items-center gap-1 shadow-xs">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span>{prod.rating}</span>
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-bold text-slate-900 text-xs leading-snug group-hover:text-emerald-700">
                  {prod.name}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{prod.description}</p>
              </div>
            </div>

            <div className="p-4 pt-0 flex items-center justify-between">
              <span className="text-base font-extrabold text-slate-900">${prod.price.toFixed(2)}</span>
              <button
                onClick={() => addToCart(prod)}
                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Drawer Modal */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">Your Basket ({cart.length} items)</h3>
              </div>
              <button onClick={() => setCartDrawerOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-3">
              {(cart || []).length === 0 ? (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <ShoppingBag className="w-10 h-10 mx-auto opacity-30" />
                  <p className="text-xs">Your shopping basket is currently empty.</p>
                </div>
              ) : (
                (cart || []).map((item) => (
                  <div
                    key={item.product.id}
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs"
                  >
                    <img
                      src={item.product.photo_url}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div className="flex-1 mx-3 min-w-0">
                      <h4 className="font-bold text-slate-900 truncate">{item.product.name}</h4>
                      <span className="text-slate-500 font-semibold">${item.product.price} each</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-800">x{item.quantity}</span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-3">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-900">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Shipping:</span>
                  <span className="font-semibold text-emerald-700">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total:</span>
                  <span className="text-emerald-700">${cartTotal.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={checkoutSuccess}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-xs shadow-md transition-colors flex items-center justify-center space-x-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{checkoutSuccess ? 'Processing Order...' : 'Express Checkout'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
