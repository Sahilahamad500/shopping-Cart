import { ShoppingCart, Zap, Shield, Truck } from 'lucide-react';

export default function ShoppingHero() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
     
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

 
      <nav className="relative z-10 flex justify-between items-center px-6 md:px-12 py-6">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <ShoppingCart className="w-8 h-8 text-purple-400" />
          <span>ShopHub</span>
        </div>
        <button className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
          Sign In
        </button>
      </nav>

      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Shop Smarter,
                <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent"> Save More</span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                Discover millions of products with exclusive deals, fast delivery, and secure payments. Your shopping destination just got better.
              </p>
            </div>

          
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50">
                Start Shopping
              </button>
              <button className="px-8 py-4 border-2 border-purple-400 hover:border-purple-300 rounded-lg font-bold text-lg transition-all duration-300 hover:bg-purple-900/30">
                Watch Demo
              </button>
            </div>

          
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl font-bold text-purple-400">10M+</div>
                <div className="text-sm text-gray-400">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-400">2M+</div>
                <div className="text-sm text-gray-400">Happy Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
            </div>
          </div>

       
          <div className="relative h-96 md:h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl border border-purple-500/20 backdrop-blur-sm">
              <div className="flex flex-col items-center justify-center h-full space-y-8">
              
                <div className="space-y-6 w-full px-8">
                  <div className="bg-slate-800/50 hover:bg-slate-700/50 p-4 rounded-xl backdrop-blur border border-purple-500/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-500/20 rounded-lg">
                        <Zap className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <div className="font-semibold">Lightning Fast</div>
                        <div className="text-sm text-gray-400">Quick checkout</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 hover:bg-slate-700/50 p-4 rounded-xl backdrop-blur border border-blue-500/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-500/20 rounded-lg">
                        <Shield className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <div className="font-semibold">100% Secure</div>
                        <div className="text-sm text-gray-400">Safe payments</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/50 hover:bg-slate-700/50 p-4 rounded-xl backdrop-blur border border-pink-500/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-pink-500/20 rounded-lg">
                        <Truck className="w-6 h-6 text-pink-400" />
                      </div>
                      <div>
                        <div className="font-semibold">Free Delivery</div>
                        <div className="text-sm text-gray-400">Orders over $50</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}