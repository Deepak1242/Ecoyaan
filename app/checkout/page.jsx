"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import CheckoutSteps from "../../components/CheckoutSteps";
import StickyStepActions from "../../components/StickyStepActions";
import { useCheckout } from "../../context/CheckoutContext";

export default function CheckoutPage() {
  const [errors, setErrors] = useState({});
  const {
    addresses,
    selectedAddressId,
    selectAddress,
    shippingAddress,
    addressDraft,
    updateAddressDraft,
    clearAddressDraft,
    saveAddress,
  } = useCheckout();
  const router = useRouter();

  const hasDraftValue = useMemo(
    () => Object.values(addressDraft).some((value) => value.trim()),
    [addressDraft]
  );

  function validate(address) {
    const newErrors = {};

    if (!address.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!address.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!address.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(address.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }
    if (!address.addressLine.trim()) {
      newErrors.addressLine = "Street address is required";
    }
    if (!address.pinCode.trim()) {
      newErrors.pinCode = "PIN code is required";
    } else if (!/^\d{6}$/.test(address.pinCode)) {
      newErrors.pinCode = "PIN code must be 6 digits";
    }
    if (!address.city.trim()) newErrors.city = "City is required";
    if (!address.state.trim()) newErrors.state = "State is required";

    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    updateAddressDraft({ [name]: value });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSaveAddress() {
    const validationErrors = validate(addressDraft);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    saveAddress(addressDraft);
    setErrors({});
    clearAddressDraft();
  }

  function handleSelectAddress(addressId) {
    selectAddress(addressId);
    setErrors((prev) => ({ ...prev, selectedAddress: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (selectedAddressId) {
      router.push("/payment");
      return;
    }

    if (!hasDraftValue) {
      setErrors((prev) => ({
        ...prev,
        selectedAddress: "Save or select an address before continuing",
      }));
      return;
    }

    const validationErrors = validate(addressDraft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    saveAddress(addressDraft);
    router.push("/payment");
  }

  const fields = [
    { name: "label", label: "Address Label", type: "text", placeholder: "Home, Office, Parents", optional: true },
    { name: "fullName", label: "Full Name", type: "text", placeholder: "Riya Sharma" },
    { name: "email", label: "Email Address", type: "email", placeholder: "riya@example.com" },
    { name: "phone", label: "Phone Number", type: "tel", placeholder: "9876543210" },
    { name: "addressLine", label: "Street Address", type: "text", placeholder: "221B MG Road" },
    { name: "landmark", label: "Landmark", type: "text", placeholder: "Near metro station", optional: true },
    { name: "pinCode", label: "PIN Code", type: "text", placeholder: "560001" },
    { name: "city", label: "City", type: "text", placeholder: "Bengaluru" },
    { name: "state", label: "State", type: "text", placeholder: "Karnataka" },
  ];

  return (
    <div className="mx-auto max-w-3xl pb-32">
      <CheckoutSteps current={2} />
      <div className="mb-6 rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          Shipping details
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-stone-900">Choose where we should deliver</h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-500">
          Save multiple addresses, switch between them anytime, and pick the one you want for this order.
        </p>
      </div>

      <form id="shipping-form" onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-stone-900">Saved addresses</h2>
              <p className="mt-1 text-sm text-stone-500">
                Your saved addresses stay available even if you reload the page.
              </p>
            </div>
            <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              {addresses.length} saved
            </div>
          </div>

          {addresses.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {addresses.map((address) => {
                const isSelected = address.id === selectedAddressId;

                return (
                  <button
                    key={address.id}
                    type="button"
                    onClick={() => handleSelectAddress(address.id)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? "border-emerald-700 bg-emerald-50 shadow-[0_18px_45px_-28px_rgba(4,120,87,0.55)]"
                        : "border-stone-200 bg-stone-50/70 hover:border-stone-300 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                          {address.label}
                        </p>
                        <p className="mt-2 text-base font-semibold text-stone-900">
                          {address.fullName}
                        </p>
                      </div>
                      <span
                        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-semibold ${
                          isSelected
                            ? "bg-emerald-700 text-white"
                            : "bg-white text-stone-500 border border-stone-200"
                        }`}
                      >
                        {isSelected ? "Use" : "Pick"}
                      </span>
                    </div>
                    <div className="mt-4 space-y-1 text-sm text-stone-600">
                      <p>{address.email}</p>
                      <p>{address.phone}</p>
                      <p>{address.addressLine}</p>
                      {address.landmark ? <p>{address.landmark}</p> : null}
                      <p>
                        {address.city}, {address.state} {address.pinCode}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-stone-200 bg-stone-50/80 px-5 py-6 text-sm text-stone-500">
              No addresses saved yet. Add one below to continue.
            </div>
          )}

          {errors.selectedAddress ? (
            <p className="mt-3 text-sm text-red-500">{errors.selectedAddress}</p>
          ) : null}
        </div>

        <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.35)]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-stone-900">Add another address</h2>
              <p className="mt-1 text-sm text-stone-500">
                New entries are saved to your address book and kept after refresh.
              </p>
            </div>
            {shippingAddress ? (
              <div className="rounded-2xl bg-stone-100 px-4 py-3 text-sm text-stone-600">
                <p className="font-semibold text-stone-900">Current selection</p>
                <p className="mt-1">{shippingAddress.label}</p>
              </div>
            ) : null}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.name}
                className={field.name === "addressLine" ? "md:col-span-2" : ""}
              >
                <label
                  htmlFor={field.name}
                  className="mb-1.5 block text-sm font-medium text-stone-700"
                >
                  {field.label}
                  {field.optional ? (
                    <span className="ml-2 text-xs font-normal text-stone-400">Optional</span>
                  ) : null}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={addressDraft[field.name]}
                  onChange={handleChange}
                  className={`w-full rounded-2xl border px-4 py-3 text-sm text-stone-900 outline-none transition ${
                    errors[field.name]
                      ? "border-red-400 bg-red-50 focus:border-red-500"
                      : "border-stone-200 bg-stone-50/80 focus:border-emerald-600 focus:bg-white"
                  }`}
                />
                {errors[field.name] ? (
                  <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleSaveAddress}
              className="rounded-2xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Save address
            </button>
            <button
              type="button"
              onClick={clearAddressDraft}
              className="rounded-2xl border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-600 transition hover:border-stone-300 hover:text-stone-900"
            >
              Clear form
            </button>
          </div>
        </div>
      </form>

      <StickyStepActions
        backHref="/cart"
        backLabel="Back"
        nextLabel="Next Step"
        nextType="submit"
        form="shipping-form"
        summary={shippingAddress ? `Delivering to ${shippingAddress.label}` : "Shipping step"}
        helperText="Select a saved address or finish the form to continue to payment."
      />
    </div>
  );
}
