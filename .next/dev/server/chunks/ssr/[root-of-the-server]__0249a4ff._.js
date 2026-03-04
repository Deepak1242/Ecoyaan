module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/layout.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/layout.jsx [app-rsc] (ecmascript)"));
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/lib/cartData.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockCart",
    ()=>mockCart
]);
const mockCart = {
    cartItems: [
        {
            product_id: 101,
            product_name: "Bamboo Toothbrush (Pack of 4)",
            product_price: 299,
            quantity: 2,
            image: "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/thumbnail.webp"
        },
        {
            product_id: 102,
            product_name: "Reusable Cotton Produce Bags",
            product_price: 450,
            quantity: 1,
            image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/thumbnail.webp"
        }
    ],
    shipping_fee: 50,
    discount_applied: 0
};
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CheckoutSteps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
const steps = [
    "Cart",
    "Shipping",
    "Payment"
];
function CheckoutSteps({ current }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center mb-8",
        children: steps.map((step, i)=>{
            const index = i + 1;
            const isCompleted = index < current;
            const isActive = index === current;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    i < steps.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx <module evaluation>", "default");
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx", "default");
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CartClient$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CartClient$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CartClient$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$lib$2f$cartData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/lib/cartData.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CheckoutSteps$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CheckoutSteps.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CartClient$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/components/CartClient.jsx [app-rsc] (ecmascript)");
;
;
;
;
function CartPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "max-w-lg mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CheckoutSteps$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                current: 1
            }, void 0, false, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold text-gray-900 mb-6",
                children: "Order Summary"
            }, void 0, false, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$components$2f$CartClient$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                initialData: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$untitled__folder__2$2f$ecoyaan$2d$checkout$2f$lib$2f$cartData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockCart"]
            }, void 0, false, {
                fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx",
                lineNumber: 10,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/untitled folder 2/ecoyaan-checkout/app/cart/page.jsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0249a4ff._.js.map