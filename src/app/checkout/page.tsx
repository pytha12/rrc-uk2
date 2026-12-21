"use client";

import { ArrowLeft, CheckCircle2, CreditCard, Lock, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BookCover } from "@/components/BookCover";
import { PageHero } from "@/components/PageHero";
import { useStore, type OrderRecord } from "@/context/StoreContext";
import { organizationInfo } from "@/data/mockData";

export default function CheckoutPage() {
  const { cart, cartSubtotal, placeOrder, orders } = useStore();
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("London");
  const [postcode, setPostcode] = useState("");

  const hasPhysical = cart.some((item) => item.selectedFormat === "Paperback");
  const shipping =
    !hasPhysical || cartSubtotal >= organizationInfo.freeShippingThreshold || cartSubtotal === 0
      ? 0
      : 3.95;
  const total = cartSubtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || cart.length === 0) return;
    const order = placeOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      shippingAddress: `${address.trim()}, ${city.trim()} ${postcode.trim()}`.replace(/^,\s*/, ""),
    });
    setCompletedOrder(order);
  };

  return (
    <>
      <PageHero
        eyebrow="RRC UK Press · Checkout"
        title="Complete Your Order"
        description="Simulated UK checkout for Dr. Beulah's Online Bookstore. No real card charges are made in this demonstration build."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {completedOrder ? (
          <div className="mx-auto max-w-2xl border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-12">
            <div className="text-center">
              <CheckCircle2 className="mx-auto size-11 text-success" />
              <p className="mt-4 text-[10px] font-semibold tracking-[0.26em] text-gold-deep uppercase">
                Order Confirmed (Simulated)
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-obsidian">
                Thank You, {completedOrder.customerName}
              </h2>
              <p className="mt-2 text-sm text-muted">
                Reference:{" "}
                <strong className="font-mono text-obsidian">{completedOrder.orderNumber}</strong> ·{" "}
                {completedOrder.date}
              </p>
            </div>

            <div className="mt-8 border border-obsidian/12 bg-alabaster p-6">
              <h3 className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                Order Summary
              </h3>
              <ul className="mt-3 divide-y divide-obsidian/10 text-sm">
                {completedOrder.items.map((item) => (
                  <li
                    key={`${item.book.id}-${item.selectedFormat}`}
                    className="flex items-center justify-between py-3"
                  >
                    <div>
                      <p className="font-serif text-base font-medium text-obsidian">
                        {item.book.title}
                      </p>
                      <p className="text-xs text-muted">
                        {item.selectedFormat} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-serif text-lg text-obsidian">
                      £{(item.book.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-1.5 border-t border-obsidian/12 pt-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>UK Delivery</span>
                  <span>
                    {completedOrder.shipping === 0
                      ? "Complimentary"
                      : `£${completedOrder.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-serif text-xl font-medium text-obsidian">
                  <span>Total (Simulated)</span>
                  <span>£{completedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-xs text-muted">
              A simulated confirmation receipt has been prepared for{" "}
              <strong>{completedOrder.customerEmail}</strong>.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/bookstore"
                className="bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
              >
                Continue Browsing
              </Link>
              <Link
                href="/"
                className="border border-obsidian/20 px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase hover:border-gold"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="mx-auto max-w-xl border border-obsidian/12 bg-white p-12 text-center shadow-card">
            <ShoppingBag className="mx-auto size-11 text-muted/40" />
            <h2 className="mt-4 font-serif text-3xl font-normal text-obsidian">
              Your Book Bag Is Empty
            </h2>
            <p className="mt-2 text-sm text-muted">
              Add one or more of Dr. Beulah&apos;s books to proceed through checkout.
            </p>
            <Link
              href="/bookstore"
              className="mt-7 inline-flex items-center gap-2 bg-obsidian px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase hover:bg-gold hover:text-obsidian"
            >
              <ArrowLeft className="size-3.5" />
              Return to Bookstore
            </Link>

            {orders.length > 0 && (
              <div className="mt-9 border-t border-obsidian/10 pt-6 text-left">
                <h3 className="text-[10px] font-semibold tracking-[0.22em] text-obsidian uppercase">
                  Recent Demo Orders
                </h3>
                <ul className="mt-3 divide-y divide-obsidian/10 text-xs text-muted">
                  {orders.slice(0, 3).map((ord) => (
                    <li key={ord.orderNumber} className="flex justify-between py-2.5">
                      <span className="font-mono font-semibold text-obsidian">
                        {ord.orderNumber}
                      </span>
                      <span>
                        {ord.date} · £{ord.total.toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <form
              onSubmit={handlePlaceOrder}
              className="space-y-6 border border-obsidian/15 bg-white p-8 shadow-editorial sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-obsidian/10 pb-4">
                <h2 className="font-serif text-3xl font-normal text-obsidian">
                  Contact &amp; Delivery
                </h2>
                <Link
                  href="/bookstore"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase hover:text-obsidian"
                >
                  <ArrowLeft className="size-3.5" />
                  Edit Bag
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="chk-name"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Hannah Mensah"
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="chk-email"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="hannah@example.co.uk"
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="chk-address"
                  className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                >
                  Street Address {hasPhysical ? "*" : "(Optional for eBooks)"}
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required={hasPhysical}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Oakwood Avenue"
                  className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="chk-city"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    City / Town
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="chk-postcode"
                    className="block text-[10px] font-semibold tracking-[0.2em] text-obsidian uppercase"
                  >
                    UK Postcode
                  </label>
                  <input
                    id="chk-postcode"
                    type="text"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="SE1 9RT"
                    className="mt-2 w-full border-b border-obsidian/25 bg-transparent py-2 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="border border-gold/40 bg-alabaster p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-obsidian uppercase">
                    <CreditCard className="size-4 text-gold-deep" />
                    <span>Simulated Payment</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.14em] text-muted uppercase">
                    <Lock className="size-3" /> Demo Mode
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  No card details or live payment processing occur. Placing this order generates a
                  local confirmation number.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-obsidian px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase transition-colors hover:bg-gold hover:text-obsidian"
              >
                Place Simulated Order · £{total.toFixed(2)}
              </button>
            </form>

            <aside className="h-fit border border-obsidian/12 bg-white p-8 shadow-card">
              <h2 className="font-serif text-2xl font-medium text-obsidian">Order Summary</h2>
              <ul className="mt-5 divide-y divide-obsidian/10">
                {cart.map((item) => (
                  <li
                    key={`${item.book.id}-${item.selectedFormat}`}
                    className="flex items-center gap-3.5 py-4 first:pt-0"
                  >
                    <div className="w-12 shrink-0">
                      <BookCover book={item.book} compact />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-base font-medium text-obsidian">
                        {item.book.title}
                      </p>
                      <p className="text-[11px] tracking-[0.1em] text-muted uppercase">
                        {item.selectedFormat} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-serif text-base font-medium text-obsidian">
                      £{(item.book.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2 border-t border-obsidian/12 pt-5 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="text-obsidian">£{cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>UK Delivery</span>
                  <span className="font-medium text-success">
                    {shipping === 0 ? "Complimentary" : `£${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-obsidian/12 pt-3 font-serif text-2xl font-medium text-obsidian">
                  <span>Total</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
