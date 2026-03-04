"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CheckoutSteps from "../../components/CheckoutSteps";
import { useCheckout } from "../../context/CheckoutContext";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  pinCode: "",
  city: "",
  state: "",
};

export default function CheckoutPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const { setShippingAddress } = useCheckout();
  const router = useRouter();

  function validate() {
    const newErrors = {};

    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }
    if (!form.pinCode.trim()) {
      newErrors.pinCode = "PIN code is required";
    } else if (!/^\d{6}$/.test(form.pinCode)) {
      newErrors.pinCode = "PIN code must be 6 digits";
    }
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";

    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setShippingAddress(form);
    router.push("/payment");
  }

  const fields = [
    { name: "fullName", label: "Full Name", type: "text", placeholder: "Riya Sharma" },
    { name: "email", label: "Email Address", type: "email", placeholder: "riya@example.com" },
    { name: "phone", label: "Phone Number", type: "tel", placeholder: "9876543210" },
    { name: "pinCode", label: "PIN Code", type: "text", placeholder: "560001" },
    { name: "city", label: "City", type: "text", placeholder: "Bengaluru" },
    { name: "state", label: "State", type: "text", placeholder: "Karnataka" },
  ];

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps current={2} />
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shipping Address</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
                  ${
                    errors[field.name]
                      ? "border-red-400 focus:border-red-500 bg-red-50"
                      : "border-gray-200 focus:border-green-600 bg-white"
                  }`}
              />
              {errors[field.name] && (
                <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>
              )}
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  );
}
