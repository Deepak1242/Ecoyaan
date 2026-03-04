(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CheckoutSteps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const steps = [
    "Cart",
    "Shipping",
    "Payment"
];
function CheckoutSteps({ current }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center mb-8",
        children: steps.map((step, i)=>{
            const index = i + 1;
            const isCompleted = index < current;
            const isActive = index === current;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  ${isCompleted ? "bg-green-700 text-white" : ""}
                  ${isActive ? "bg-green-700 text-white ring-4 ring-green-100" : ""}
                  ${!isCompleted && !isActive ? "bg-gray-200 text-gray-500" : ""}
                `,
                                children: isCompleted ? "✓" : index
                            }, void 0, false, {
                                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx",
                                lineNumber: 14,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `text-xs mt-1 font-medium ${isActive ? "text-green-700" : "text-gray-400"}`,
                                children: step
                            }, void 0, false, {
                                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx",
                                lineNumber: 23,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx",
                        lineNumber: 13,
                        columnNumber: 13
                    }, this),
                    i < steps.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `h-px w-16 mx-2 mb-4 ${isCompleted ? "bg-green-700" : "bg-gray-200"}`
                    }, void 0, false, {
                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx",
                        lineNumber: 32,
                        columnNumber: 15
                    }, this)
                ]
            }, step, true, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx",
                lineNumber: 12,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = CheckoutSteps;
var _c;
__turbopack_context__.k.register(_c, "CheckoutSteps");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CheckoutPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CheckoutSteps$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$context$2f$CheckoutContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/context/CheckoutContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const initialForm = {
    fullName: "",
    email: "",
    phone: "",
    pinCode: "",
    city: "",
    state: ""
};
function CheckoutPage() {
    _s();
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialForm);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const { setShippingAddress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$context$2f$CheckoutContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCheckout"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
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
        setForm((prev)=>({
                ...prev,
                [name]: value
            }));
        if (errors[name]) {
            setErrors((prev)=>({
                    ...prev,
                    [name]: ""
                }));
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
        {
            name: "fullName",
            label: "Full Name",
            type: "text",
            placeholder: "Riya Sharma"
        },
        {
            name: "email",
            label: "Email Address",
            type: "email",
            placeholder: "riya@example.com"
        },
        {
            name: "phone",
            label: "Phone Number",
            type: "tel",
            placeholder: "9876543210"
        },
        {
            name: "pinCode",
            label: "PIN Code",
            type: "text",
            placeholder: "560001"
        },
        {
            name: "city",
            label: "City",
            type: "text",
            placeholder: "Bengaluru"
        },
        {
            name: "state",
            label: "State",
            type: "text",
            placeholder: "Karnataka"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "max-w-lg mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CheckoutSteps$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                current: 2
            }, void 0, false, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold text-gray-900 mb-6",
                children: "Shipping Address"
            }, void 0, false, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleSubmit,
                noValidate: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4",
                        children: fields.map((field)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: field.name,
                                        className: "block text-sm font-medium text-gray-700 mb-1",
                                        children: field.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                                        lineNumber: 85,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: field.name,
                                        name: field.name,
                                        type: field.type,
                                        placeholder: field.placeholder,
                                        value: form[field.name],
                                        onChange: handleChange,
                                        className: `w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
                  ${errors[field.name] ? "border-red-400 focus:border-red-500 bg-red-50" : "border-gray-200 focus:border-green-600 bg-white"}`
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                                        lineNumber: 91,
                                        columnNumber: 15
                                    }, this),
                                    errors[field.name] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-red-500 text-xs mt-1",
                                        children: errors[field.name]
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                                        lineNumber: 106,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, field.name, true, {
                                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        className: "w-full mt-6 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors",
                        children: "Continue to Payment"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/checkout/page.jsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
_s(CheckoutPage, "0vAB5AufRBqBOEfWB/jAgphuVZE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$context$2f$CheckoutContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCheckout"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = CheckoutPage;
var _c;
__turbopack_context__.k.register(_c, "CheckoutPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_untitled%20folder%202_ecoyaan-checkout_28e6c2a6._.js.map