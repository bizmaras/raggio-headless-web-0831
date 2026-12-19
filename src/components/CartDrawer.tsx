'use client';

import { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { HAS_ORDER_URL, ORDER_LINKS } from '@/config/ordering';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, updateQuantity, removeFromCart, clearCart } = useCartStore();

  useEffect(() => {
    if (!isCartOpen) return;

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={closeCart}
        aria-hidden="true"
        className="fixed inset-0 bg-text/40 backdrop-blur-sm transition-opacity cursor-pointer"
      />

      <div
        className="fixed inset-y-0 right-0 max-w-full flex pl-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="w-screen max-w-md bg-bg border-l border-border text-text flex flex-col justify-between shadow-lg">

          <div className="p-6 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand" aria-hidden="true" />
              <h2 id="cart-drawer-title" className="type-h3 text-text">Your Order</h2>
            </div>
            <button
              onClick={closeCart}
              aria-label="Close cart"
              className="p-2 text-brand hover:text-text hover:bg-surface rounded-[var(--radius-button)] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-brand">
                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" aria-hidden="true" />
                <p className="type-body text-text">Your cart is empty</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.name}
                  className="bg-surface border border-border p-4 rounded-[var(--radius-card)] flex items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-base text-text">{item.name}</p>
                    <span className="text-brand text-sm font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-bg border border-border rounded-[var(--radius-button)] p-1">
                    <button
                      onClick={() => updateQuantity(item.name, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      disabled={item.quantity <= 1}
                      className="p-1 text-brand hover:text-text transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="text-sm font-semibold px-1 text-text" aria-live="polite">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.name, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="p-1 text-brand hover:text-text transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.name)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="text-brand hover:text-text transition-colors p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-border space-y-4 bg-surface">
              <div className="flex justify-between text-lg font-semibold text-text">
                <span>Subtotal</span>
                <span className="text-brand">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="space-y-3">
                <a
                  href={ORDER_LINKS.root}
                  target={HAS_ORDER_URL ? '_blank' : undefined}
                  rel={HAS_ORDER_URL ? 'noopener noreferrer' : undefined}
                  onClick={closeCart}
                  className="btn-primary w-full text-center"
                >
                  {HAS_ORDER_URL ? 'Checkout (Standard Menu)' : 'Call to order'}
                </a>

                {HAS_ORDER_URL && (
                  <a
                    href={ORDER_LINKS.catering}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeCart}
                    className="btn-secondary w-full text-center"
                  >
                    Checkout (Catering)
                  </a>
                )}
              </div>

              <button
                onClick={clearCart}
                className="w-full type-small text-brand hover:text-text transition-colors py-1 cursor-pointer mt-1"
              >
                Clear Cart
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}