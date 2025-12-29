// app/Blog/page.jsx
"use client";

import { useState } from "react";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Wireless Headphones", price: 4999, quantity: 1, image: "🎧" },
    { id: 2, name: "USB-C Cable", price: 599, quantity: 2, image: "🔌" },
    { id: 3, name: "Phone Case", price: 399, quantity: 1, image: "📱" },
  ]);

  const discount = 10;

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      setCartItems(cartItems.filter((item) => item.id !== id));
      return;
    }

    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };


  let subtotal = 0;
  cartItems.forEach((item) => {
    subtotal += item.price * item.quantity;
  });

  const discountAmount = parseInt((subtotal * discount) / 100);
  const tax = parseInt((subtotal - discountAmount) * 0.18);
  const shipping = subtotal > 10000 ? 0 : 199;
  const total = subtotal - discountAmount + tax + shipping;

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-3 sm:px-4 overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full">


        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 flex items-center gap-3">
            <ShoppingCart className="w-9 h-9 text-blue-600" />
            Shopping Cart
          </h1>
          <p className="text-slate-600 mt-1">
            You have {cartItems.length} items
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">


          <div className="lg:col-span-2 w-full">
            <div className="bg-white rounded-lg shadow-md p-3 sm:p-5 space-y-4 w-full">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 p-4 border border-slate-300 rounded-lg w-full"
                >

                  <div className="text-4xl shrink-0">{item.image}</div>

                  <div className="flex-1 w-full">
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                      {item.name}
                    </h3>
                    <p className="text-blue-700 font-bold text-lg">
                      ₹{item.price}
                    </p>
                  </div>


                  <div className="flex items-center gap-2 bg-slate-200 px-2 py-2 rounded-lg shrink-0">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 bg-white border border-slate-400 rounded-md hover:bg-slate-300"
                    >
                      <Minus className="w-4 h-4 text-slate-900" />
                    </button>

                    <span className="w-8 text-center text-lg font-bold text-slate-900">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 bg-white border border-slate-400 rounded-md hover:bg-slate-300"
                    >
                      <Plus className="w-4 h-4 text-slate-900" />
                    </button>
                  </div>


                  <div className="w-full sm:w-auto text-left sm:text-right shrink-0">
                    <p className="font-bold text-lg text-slate-900">
                      ₹{item.price * item.quantity}
                    </p>
                    <p className="text-xs text-slate-600">Item Total</p>
                  </div>


                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded shrink-0"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>


          {/* SUMMARY */}
          <div className="lg:col-span-1 w-full">
            <div className="bg-white rounded-lg shadow-md p-5 space-y-4 lg:sticky lg:top-6 w-full">

              <div className="flex justify-between font-semibold text-slate-900 text-base sm:text-lg">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between font-semibold text-green-700 text-base sm:text-lg">
                <span>Discount ({discount}%)</span>
                <span>-₹{discountAmount}</span>
              </div>

              <div className="flex justify-between font-semibold text-slate-900 text-base sm:text-lg">
                <span>Tax (18%)</span>
                <span>₹{tax}</span>
              </div>

              <div className="flex justify-between font-semibold text-slate-900 text-base sm:text-lg">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>

              <hr />

              <div className="flex justify-between items-center font-bold text-slate-900 text-xl sm:text-2xl">
                <span>Total</span>
                <span className="text-blue-700 text-xl sm:text-2xl">₹{total}</span>
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                Proceed to Checkout
              </button>

              <button className="w-full border-2 border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50">
                Continue Shopping
              </button>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
}
