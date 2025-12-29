"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { removeFromCart } from "../../redux/cartSlice";
// import Link from "next/link";
import { ShoppingCart } from 'lucide-react';


const listItem = [
  { name: "Home", href: "/hero" },
  { name: "Products", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "careers", href: "/careers" },
  { name: "Blog", href: "/Blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState("");

  const handleNavClick = (href) => {
    router.push(href);
    setMenuOpen(false);
  };


  // const searchHandle = () => {
  //   alert("Searching for: " + search);
  //   if (search.trim() !== "") {
  //     router.push(`/search/${encodeURIComponent(search.trim())}`);
  //   }
  // };



  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    router.push("/login");
  };


  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <nav className="sticky top-0 w-full bg-gradient-to-r from-blue-700 via-indigo-400 to-purple-700 text-white px-4 md:px-6 py-4 shadow-lg z-50">


      <div className="flex justify-between items-center">


        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2 text-2xl font-bold">
            <ShoppingCart className="w-8 h-8 text-purple-400" />
            <span>ShopHub</span>
          </div>


          <div className="hidden md:flex items-center">
            <input
              type="text"
              placeholder="Search..."
              // value={search}
              // onChange={(e) => setSearch(e.target.value)}
              // onKeyDown={(e) => {
              // if (e.key === "Enter") searchHandle();
              // }}
              className="bg-white text-black px-3 py-2 placeholder:text-gray-400 focus:outline-none"
            />



            <span
              // onClick={searchHandle}
              className="h-[40px] px-3 flex items-center bg-amber-300 cursor-pointer"
            >
              <i className="ri-search-line text-xl"></i>
            </span>
          </div>
        </div>


        <div className="hidden md:flex gap-6 text-sm font-medium">
          {listItem.map((link, idx) => (
            <span
              key={idx}
              onClick={() => handleNavClick(link.href)}
              className="cursor-pointer hover:text-yellow-300 hover:underline transition"
            >
              {link.name}
            </span>
          ))}
        </div>



        <div className="flex items-center gap-4">

          <div className="relative">
            <span
              className="text-3xl cursor-pointer"
              onClick={() => setShowCart(!showCart)}
            >
              <i className="ri-shopping-cart-fill"></i>

              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItems.length}
                </span>
              )}
            </span>

            {showCart && (
              <div className="absolute right-0 mt-2 w-72 bg-white text-black shadow-lg rounded-lg p-4 z-50">
                {cartItems.length === 0 ? (
                  <p className="text-sm text-gray-500">Cart is empty</p>
                ) : (
                  <>
                    <ul className="max-h-60 overflow-y-auto">
                      {cartItems.map((item, index) => (
                        <li key={index} className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-10 h-10 object-contain rounded"
                            />
                            <span className="text-sm">{item.title}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold">Rs {item.price}</span>
                            <button
                              onClick={() => dispatch(removeFromCart(index))}
                              className="text-red-500 hover:text-red-700 text-l"
                            >
                              X
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t pt-2 flex justify-between font-bold text-green-600">
                      <span>Total</span>
                      <span>Rs {totalPrice}</span>
                    </div>
                  </>
                )}
              </div>
            )}

          </div>


          <button
            onClick={handleLogout}
            className="bg-white text-indigo-600 text-sm font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition"
          >
            Logout
          </button>


          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={menuOpen ? "ri-close-line" : "ri-menu-line"}></i>
          </button>
        </div>
      </div>


      {menuOpen && (
        <div className="md:hidden mt-4 bg-white text-black rounded-lg shadow-lg p-4 space-y-4">


          <div className="flex">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 border px-3 py-2 outline-none rounded-l"
            />
            <span className="px-3 py-2 bg-amber-300 rounded-r">
              <i className="ri-search-line"></i>
            </span>
          </div>

          {listItem.map((link, idx) => (
            <span
              key={idx}
              onClick={() => handleNavClick(link.href)}
              className="block py-2 font-medium hover:text-indigo-600"
            >
              {link.name}
            </span>
          ))}



        </div>
      )}
    </nav>



  );
}



