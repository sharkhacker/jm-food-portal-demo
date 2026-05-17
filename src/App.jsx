import { useState } from 'react';
import { products, categories, brands } from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeBrand, setActiveBrand] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filteredProducts = products.filter((p) => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (activeBrand !== 'all' && p.brand !== activeBrand) return false;
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.brand.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) => prev.map((item) => item.id === id ? { ...item, qty } : item));
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const placeOrder = () => {
    setOrderPlaced(true);
    setShowCart(false);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Submitted!</h2>
          <p className="text-gray-600 mb-4">Order #JM-{String(Date.now()).slice(-6)}</p>
          <p className="text-gray-500 mb-6">Your order has been received. The JM Food Products team will confirm and schedule delivery within 2 hours.</p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-800 font-semibold">Estimated Delivery: Tomorrow by 6:00 AM</p>
            <p className="text-green-600 text-sm">Houston Metro Area</p>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-6">Total: ${cartTotal.toFixed(2)}</p>
          <button onClick={() => { setOrderPlaced(false); setCart([]); }} className="bg-red-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition">
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-red-800 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">JM Food Products</h1>
            <p className="text-red-200 text-xs">Wholesale Ordering Portal — Houston, TX</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm text-red-200">Welcome back,</p>
              <p className="text-sm font-semibold">Bayou City Bistro</p>
            </div>
            <button onClick={() => setShowCart(true)} className="relative bg-red-900 hover:bg-red-950 px-4 py-2 rounded-lg transition">
              🛒 Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="bg-yellow-50 border-b border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-2">
          <div>
            <p className="text-sm font-semibold text-yellow-800">⚡ Quick Reorder — Last order: May 14, 2026</p>
            <p className="text-xs text-yellow-600">6 items • $487.86</p>
          </div>
          <button onClick={() => {
            setCart([
              { ...products[0], qty: 2 },
              { ...products[4], qty: 1 },
              { ...products[7], qty: 1 },
              { ...products[14], qty: 2 },
              { ...products[17], qty: 3 },
              { ...products[19], qty: 1 },
            ]);
            setShowCart(true);
          }} className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
            Reorder in 1 Click
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products or brands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <button onClick={() => setActiveCategory('all')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeCategory === 'all' ? 'bg-red-700 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'}`}>
            All Products
          </button>
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeCategory === cat.id ? 'bg-red-700 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'}`}>
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setActiveBrand('all')} className={`px-3 py-1 rounded text-xs font-medium transition ${activeBrand === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
            All Brands
          </button>
          {brands.map((brand) => (
            <button key={brand} onClick={() => setActiveBrand(brand)} className={`px-3 py-1 rounded text-xs font-medium transition ${activeBrand === brand ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
              {brand}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
              <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <p className="text-xs text-red-600 font-semibold uppercase">{product.brand}</p>
                <h3 className="font-semibold text-gray-900 mt-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{product.unit}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  {product.inStock ? (
                    <button onClick={() => addToCart(product)} className="bg-red-700 hover:bg-red-800 text-white text-sm px-3 py-1.5 rounded-lg font-medium transition">
                      + Add
                    </button>
                  ) : (
                    <span className="text-sm text-gray-400 font-medium">Out of Stock</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-2">🔍</p>
            <p>No products found. Try a different filter.</p>
          </div>
        )}
      </div>

      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCart(false)} />
          <div className="relative bg-white w-full max-w-md shadow-xl flex flex-col h-full">
            <div className="p-4 border-b flex items-center justify-between">
              <h2 className="text-lg font-bold">Your Order ({cartCount} items)</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center mt-8">Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-3 border-b">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.unit}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 rounded bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300">-</button>
                      <span className="text-sm font-semibold w-6 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 rounded bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300">+</button>
                    </div>
                    <p className="text-sm font-bold w-16 text-right">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-bold text-xl">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                  <span>Delivery</span>
                  <span>Tomorrow by 6:00 AM</span>
                </div>
                <button onClick={placeOrder} className="w-full bg-red-700 hover:bg-red-800 text-white py-3 rounded-lg font-bold text-lg transition">
                  Submit Order
                </button>
                <p className="text-xs text-gray-400 text-center mt-2">JM team confirms within 2 hours</p>
              </div>
            )}
          </div>
        </div>
      )}

      {cartCount > 0 && !showCart && (
        <button onClick={() => setShowCart(true)} className="fixed bottom-4 right-4 sm:hidden bg-red-700 text-white px-5 py-3 rounded-full shadow-lg font-semibold flex items-center gap-2">
          🛒 {cartCount} items — ${cartTotal.toFixed(2)}
        </button>
      )}
    </div>
  );
}

export default App;
