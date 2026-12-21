"use client";

import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { BookCover } from "@/components/BookCover";
import { useStore } from "@/context/StoreContext";
import { organizationInfo } from "@/data/mockData";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
  } = useStore();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isCartOpen) {
        setIsCartOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const threshold = organizationInfo.freeShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / threshold) * 100);
  const hasPhysical = cart.some((item) => item.selectedFormat === "Paperback");
  const qualifiesFreeShipping = !hasPhysical || cartSubtotal >= threshold;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-obsidian/70 backdrop-blur-xs transition-opacity"
      />

      <div className="animate-slide-right relative z-10 flex h-full w-full max-w-md flex-col border-l border-gold/25 bg-alabaster shadow-2xl">
        <div className="flex items-center justify-between border-b border-obsidian/10 bg-white px-6 py-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
              RRC UK Press
            </p>
            <h2 className="mt-0.5 font-serif text-2xl font-medium text-obsidian">
              Your Book Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="border border-obsidian/15 p-2 text-muted transition-colors hover:border-gold hover:text-obsidian"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Free UK Delivery Bar */}
        {cart.length > 0 && (
          <div className="border-b border-obsidian/10 bg-limestone/60 px-6 py-3.5">
            <div className="flex items-center gap-2 text-xs text-obsidian">
              <Truck className="size-4 text-gold-deep" aria-hidden="true" />
              {qualifiesFreeShipping ? (
                <span className="font-medium">
                  {!hasPhysical
                    ? "Complimentary instant digital delivery."
                    : "Complimentary UK Standard Delivery unlocked."}
                </span>
              ) : (
                <span>
                  Add <strong className="text-obsidian">£{remaining.toFixed(2)}</strong> more for
                  complimentary UK delivery
                </span>
              )}
            </div>
            <div className="mt-2 h-[2px] w-full overflow-hidden bg-obsidian/10">
              <div
                className="h-full bg-gold transition-all duration-300"
                style={{ width: `${qualifiesFreeShipping ? 100 : progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex size-16 items-center justify-center border border-obsidian/15 bg-white text-obsidian/35">
                <ShoppingBag className="size-7" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-medium text-obsidian">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Explore Dr. Beulah&apos;s published editions on restoration, devotion, leadership,
                and youth empowerment.
              </p>
              <Link
                href="/bookstore"
                onClick={() => setIsCartOpen(false)}
                className="mt-7 inline-flex items-center gap-2 bg-obsidian px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-obsidian-soft"
              >
                Explore Bookstore
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-obsidian/10">
              {cart.map((item) => (
                <li
                  key={`${item.book.id}-${item.selectedFormat}`}
                  className="flex gap-4 py-5 first:pt-0"
                >
                  <div className="w-16 shrink-0">
                    <BookCover book={item.book} compact />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-medium leading-snug text-obsidian">
                          {item.book.title}
                        </h3>
                        <button
                          type="button"
                          aria-label={`Remove ${item.book.title}`}
                          onClick={() => removeFromCart(item.book.id, item.selectedFormat)}
                          className="p-1 text-muted hover:text-red-700"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] tracking-[0.12em] text-muted uppercase">
                        {item.selectedFormat}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-obsidian/15 bg-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(item.book.id, item.selectedFormat, item.quantity - 1)
                          }
                          className="p-2 text-obsidian hover:text-gold-deep"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold text-obsidian">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(item.book.id, item.selectedFormat, item.quantity + 1)
                          }
                          className="p-2 text-obsidian hover:text-gold-deep"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="font-serif text-lg font-medium text-obsidian">
                        £{(item.book.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div className="border-t border-obsidian/10 bg-white px-6 py-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="text-obsidian">£{cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>UK Delivery</span>
                <span className="font-medium text-success">
                  {qualifiesFreeShipping ? "Complimentary" : "£3.95"}
                </span>
              </div>
              <div className="flex justify-between border-t border-obsidian/10 pt-3 font-serif text-xl font-medium text-obsidian">
                <span>Total</span>
                <span>£{(cartSubtotal + (qualifiesFreeShipping ? 0 : 3.95)).toFixed(2)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase transition-colors hover:bg-obsidian-soft"
            >
              Proceed to Checkout
              <ArrowRight className="size-3.5" />
            </Link>
            <p className="mt-3 text-center text-[11px] text-muted">
              Proceeds sustain Dr. Beulah&apos;s ministry &amp; RRC UK youth programmes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
