"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { Book } from "@/data/mockData";

export interface CartItem {
  book: Book;
  selectedFormat: "Paperback" | "eBook";
  quantity: number;
}

export interface RsvpRecord {
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  guests: number;
  registeredAt: string;
}

export interface DonationRecord {
  id: string;
  amount: number;
  frequency: "one-time" | "monthly";
  fund: string;
  donorName: string;
  donorEmail: string;
  giftAid: boolean;
  date: string;
}

export interface OrderRecord {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  date: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: "success" | "info";
}

interface PersistedState {
  cart: CartItem[];
  rsvps: RsvpRecord[];
  donations: DonationRecord[];
  orders: OrderRecord[];
  subscribers: string[];
}

interface StoreContextValue {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (book: Book, format?: "Paperback" | "eBook") => void;
  removeFromCart: (bookId: string, format: "Paperback" | "eBook") => void;
  updateQuantity: (bookId: string, format: "Paperback" | "eBook", quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  rsvps: RsvpRecord[];
  addRsvp: (record: Omit<RsvpRecord, "registeredAt">) => void;
  isRsvped: (eventId: string) => boolean;
  donations: DonationRecord[];
  addDonation: (record: Omit<DonationRecord, "id" | "date">) => DonationRecord;
  orders: OrderRecord[];
  placeOrder: (
    details: Pick<OrderRecord, "customerName" | "customerEmail" | "shippingAddress">,
  ) => OrderRecord;
  subscribers: string[];
  addSubscriber: (email: string) => void;
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, tone?: "success" | "info") => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = "rrc_uk_store_v1";

const EMPTY_STATE: PersistedState = {
  cart: [],
  rsvps: [],
  donations: [],
  orders: [],
  subscribers: [],
};

let cachedState: PersistedState | null = null;
const listeners = new Set<() => void>();

function loadState(): PersistedState {
  if (typeof window === "undefined") return EMPTY_STATE;
  if (cachedState) return cachedState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedState = EMPTY_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    cachedState = {
      cart: parsed.cart ?? [],
      rsvps: parsed.rsvps ?? [],
      donations: parsed.donations ?? [],
      orders: parsed.orders ?? [],
      subscribers: parsed.subscribers ?? [],
    };
    return cachedState;
  } catch {
    cachedState = EMPTY_STATE;
    return cachedState;
  }
}

function updatePersistedState(updater: (prev: PersistedState) => PersistedState) {
  const next = updater(loadState());
  cachedState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedState = null;
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getServerSnapshot(): PersistedState {
  return EMPTY_STATE;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const persisted = useSyncExternalStore(subscribe, loadState, getServerSnapshot);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, tone: "success" | "info" = "success") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    [],
  );

  const addToCart = useCallback(
    (book: Book, format?: "Paperback" | "eBook") => {
      const selectedFormat = format ?? book.format;
      updatePersistedState((prev) => {
        const existing = prev.cart.find(
          (item) => item.book.id === book.id && item.selectedFormat === selectedFormat,
        );
        const nextCart = existing
          ? prev.cart.map((item) =>
              item.book.id === book.id && item.selectedFormat === selectedFormat
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            )
          : [...prev.cart, { book, selectedFormat, quantity: 1 }];
        return { ...prev, cart: nextCart };
      });
      setIsCartOpen(true);
      showToast("Added to your bag", `${book.title} (${selectedFormat})`);
    },
    [showToast],
  );

  const removeFromCart = useCallback((bookId: string, format: "Paperback" | "eBook") => {
    updatePersistedState((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (item) => !(item.book.id === bookId && item.selectedFormat === format),
      ),
    }));
  }, []);

  const updateQuantity = useCallback(
    (bookId: string, format: "Paperback" | "eBook", quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(bookId, format);
        return;
      }
      updatePersistedState((prev) => ({
        ...prev,
        cart: prev.cart.map((item) =>
          item.book.id === bookId && item.selectedFormat === format ? { ...item, quantity } : item,
        ),
      }));
    },
    [removeFromCart],
  );

  const clearCart = useCallback(() => {
    updatePersistedState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const cartCount = useMemo(
    () => persisted.cart.reduce((sum, item) => sum + item.quantity, 0),
    [persisted.cart],
  );

  const cartSubtotal = useMemo(
    () => persisted.cart.reduce((sum, item) => sum + item.book.price * item.quantity, 0),
    [persisted.cart],
  );

  const addRsvp = useCallback(
    (record: Omit<RsvpRecord, "registeredAt">) => {
      const entry: RsvpRecord = {
        ...record,
        registeredAt: new Date().toISOString(),
      };
      updatePersistedState((prev) => ({
        ...prev,
        rsvps: [entry, ...prev.rsvps.filter((r) => r.eventId !== record.eventId)],
      }));
      showToast("RSVP Confirmed", `You are registered for ${record.eventTitle}.`);
    },
    [showToast],
  );

  const isRsvped = useCallback(
    (eventId: string) => persisted.rsvps.some((r) => r.eventId === eventId),
    [persisted.rsvps],
  );

  const addDonation = useCallback(
    (record: Omit<DonationRecord, "id" | "date">): DonationRecord => {
      const entry: DonationRecord = {
        ...record,
        id: `RRC-DON-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      };
      updatePersistedState((prev) => ({
        ...prev,
        donations: [entry, ...prev.donations],
      }));
      showToast(
        "Thank you for your generosity",
        `Simulated £${record.amount.toFixed(2)} ${record.frequency} gift recorded.`,
      );
      return entry;
    },
    [showToast],
  );

  const placeOrder = useCallback(
    (
      details: Pick<OrderRecord, "customerName" | "customerEmail" | "shippingAddress">,
    ): OrderRecord => {
      const currentCart = loadState().cart;
      const subtotal = currentCart.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
      const hasPhysical = currentCart.some((item) => item.selectedFormat === "Paperback");
      const shipping = !hasPhysical || subtotal >= 30 || subtotal === 0 ? 0 : 3.95;
      const order: OrderRecord = {
        orderNumber: `RRC-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
        items: currentCart,
        subtotal,
        shipping,
        total: subtotal + shipping,
        ...details,
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      };
      updatePersistedState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        cart: [],
      }));
      showToast("Order Confirmed", `Reference ${order.orderNumber} has been created.`);
      return order;
    },
    [showToast],
  );

  const addSubscriber = useCallback(
    (email: string) => {
      const cleaned = email.trim().toLowerCase();
      if (!cleaned) return;
      updatePersistedState((prev) => ({
        ...prev,
        subscribers: prev.subscribers.includes(cleaned)
          ? prev.subscribers
          : [cleaned, ...prev.subscribers],
      }));
      showToast("Welcome to the community", `Simulated welcome email sent to ${cleaned}.`);
    },
    [showToast],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart: persisted.cart,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartSubtotal,
      rsvps: persisted.rsvps,
      addRsvp,
      isRsvped,
      donations: persisted.donations,
      addDonation,
      orders: persisted.orders,
      placeOrder,
      subscribers: persisted.subscribers,
      addSubscriber,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      persisted,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartSubtotal,
      addRsvp,
      isRsvped,
      addDonation,
      placeOrder,
      addSubscriber,
      toasts,
      showToast,
      dismissToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
