"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const SHIPPING_FEE = 50;
export const EMPTY_ADDRESS = {
  label: "",
  fullName: "",
  email: "",
  phone: "",
  addressLine: "",
  landmark: "",
  pinCode: "",
  city: "",
  state: "",
};

const STORAGE_KEY = "ecoyaan-checkout-state";

const CheckoutContext = createContext(null);

function getDefaultState() {
  return {
    cartItems: [],
    addresses: [],
    selectedAddressId: null,
    addressDraft: EMPTY_ADDRESS,
  };
}

function readPersistedState() {
  if (typeof window === "undefined") {
    return getDefaultState();
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return getDefaultState();
    }

    const parsedValue = JSON.parse(storedValue);

    return {
      cartItems: Array.isArray(parsedValue.cartItems) ? parsedValue.cartItems : [],
      addresses: Array.isArray(parsedValue.addresses) ? parsedValue.addresses : [],
      selectedAddressId:
        typeof parsedValue.selectedAddressId === "string"
          ? parsedValue.selectedAddressId
          : null,
      addressDraft: {
        ...EMPTY_ADDRESS,
        ...(parsedValue.addressDraft ?? {}),
      },
    };
  } catch {
    return getDefaultState();
  }
}

function createAddressId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `address-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function CheckoutProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [addressDraft, setAddressDraft] = useState(EMPTY_ADDRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const persistedState = readPersistedState();

    setCartItems(persistedState.cartItems);
    setAddresses(persistedState.addresses);
    setSelectedAddressId(persistedState.selectedAddressId);
    setAddressDraft(persistedState.addressDraft);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cartItems,
        addresses,
        selectedAddressId,
        addressDraft,
      })
    );
  }, [addressDraft, addresses, cartItems, hydrated, selectedAddressId]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    if (selectedAddressId && addresses.some((address) => address.id === selectedAddressId)) {
      return;
    }

    setSelectedAddressId(addresses[0]?.id ?? null);
  }, [addresses, hydrated, selectedAddressId]);

  function addToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product_id === product.product_id);
      if (existing) {
        return prev.map((i) =>
          i.product_id === product.product_id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((i) => i.product_id !== productId));
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.product_id === productId ? { ...i, quantity } : i
      )
    );
  }

  function seedCart(items) {
    setCartItems(items);
  }

  function updateAddressDraft(updates) {
    setAddressDraft((prev) => ({ ...prev, ...updates }));
  }

  function clearAddressDraft() {
    setAddressDraft(EMPTY_ADDRESS);
  }

  function saveAddress(addressInput) {
    const addressId = addressInput.id || createAddressId();

    setAddresses((prev) => {
      const existingAddress = prev.find((address) => address.id === addressId);
      const fallbackLabel = existingAddress?.label || `Address ${prev.length + 1}`;
      const nextAddress = {
        ...EMPTY_ADDRESS,
        ...addressInput,
        id: addressId,
        label: addressInput.label.trim() || fallbackLabel,
      };

      if (existingAddress) {
        return prev.map((address) =>
          address.id === addressId ? nextAddress : address
        );
      }

      return [...prev, nextAddress];
    });

    setSelectedAddressId(addressId);
    setAddressDraft(EMPTY_ADDRESS);

    return addressId;
  }

  function setShippingAddress(addressInput) {
    return saveAddress(addressInput);
  }

  const shippingAddress = useMemo(
    () => addresses.find((address) => address.id === selectedAddressId) ?? null,
    [addresses, selectedAddressId]
  );

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CheckoutContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        seedCart,
        cartCount,
        hydrated,
        addresses,
        selectedAddressId,
        selectAddress: setSelectedAddressId,
        shippingAddress,
        setShippingAddress,
        addressDraft,
        updateAddressDraft,
        clearAddressDraft,
        saveAddress,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error("useCheckout must be used inside CheckoutProvider");
  return ctx;
}
