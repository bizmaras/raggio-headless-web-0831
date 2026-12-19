'use client';

import { X, Utensils, ExternalLink } from 'lucide-react';
import { getOrderUrl, STORE } from '@/config/ordering';

interface ItemDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  price: number;
  description: string;
  image?: string;
  ingredients?: string[];
}

export default function ItemDetailModal({
  isOpen,
  onClose,
  name,
  price,
  description,
  image,
  ingredients = ['Grande Mozzarella', 'Fresh Garlic', 'Extra Virgin Olive Oil', 'Signature House Sauce']
}: ItemDetailModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text/40 backdrop-blur-sm animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-modal-title"
        className="relative w-full max-w-4xl bg-bg border border-border rounded-[var(--radius-card)] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-[var(--radius-button)] bg-bg/90 border border-border text-brand hover:text-text hover:bg-surface transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content Container */}
        <div className="flex flex-col md:flex-row md:min-h-[480px]">
          {/* Left: Product Image */}
          <div className="md:w-1/2 h-64 md:h-auto relative bg-surface overflow-hidden">
            <img
              src={image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop'}
              alt={name}
              className="w-full h-full object-cover saturate-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent md:hidden" />
          </div>

          {/* Right: Product Details & Ingredients */}
          <div className="md:w-1/2 p-7 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 id="item-modal-title" className="text-2xl font-extrabold text-cream leading-tight">
                  {name}
                </h3>
                <span className="text-xl font-bold text-gold-bright shrink-0">
                  ${price.toFixed(2)}
                </span>
              </div>

              <p className="text-stone text-xs md:text-sm leading-relaxed mb-6">
                {description || 'Prepared fresh daily with premium artisanal ingredients.'}
              </p>

              {/* Ingredients List */}
              <div className="mb-6">
                <h4 className="text-xs font-mono font-bold text-gold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5" />
                  Key Ingredients
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium bg-panel border border-panel-border text-cream/90 px-2.5 py-1 rounded-md"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Order CTA */}
            {(() => {
              const orderUrl = getOrderUrl();
              return (
                <a
                  href={orderUrl ?? STORE.phoneHref}
                  target={orderUrl ? '_blank' : undefined}
                  rel={orderUrl ? 'noopener noreferrer' : undefined}
                  className="w-full btn-gold text-sm py-3 rounded-xl"
                >
                  {orderUrl ? 'Order Online' : 'Call to order'}
                  <ExternalLink className="w-4 h-4" />
                </a>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}