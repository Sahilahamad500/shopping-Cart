"use client";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/productsSlice";
import { addToCart } from "../redux/cartSlice";
import { useRouter } from "next/navigation";

function Home() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { items, loading, error } = useSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [errorMessage, setErrorMessage] = useState("");


   
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setErrorMessage("");
    }
  },[router])

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return ( 
    <div className="p-4 bg-blue-100">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((product) => (
          <div
            key={product.id}
            className="border border-gray-300 rounded-lg p-4 bg-white flex flex-col"
          >
            <div className="h-40 flex items-center justify-center mb-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <h3 className="text-sm font-semibold text-blue-400 text-center mb-2">
              {product.title}
            </h3>

            <p className="text-lg font-bold text-green-600 text-center mb-4">
              Rs {product.price}
            </p>
            

            <div className="flex gap-2 mt-auto">
              <button
                onClick={() => dispatch(addToCart(product))}
                className="flex-1 bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>

              <button
                onClick={() => setSelectedProduct(product)}
                className="flex-1 border border-blue-600 bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg w-96 relative">
            <button
              className="absolute top-2 right-2 text-red-500 font-bold"
              onClick={() => setSelectedProduct("")}
            >
              <i class="ri-delete-bin-5-line"></i>
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="w-full h-48 object-contain mb-4"
            />

            <h2 className="text-lg font-bold text-blue-500 mb-2">{selectedProduct.title}</h2>
            <p className="text-green-600 font-bold mb-2">Rs {selectedProduct.price}</p>

            <div className="flex justify-between">
              <button
                onClick={() => dispatch(addToCart(selectedProduct))}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"> Update</button>
            </div>
          </div>
         
        </div>
      )}
  
    
    </div>
   
  );
}

export default Home;




