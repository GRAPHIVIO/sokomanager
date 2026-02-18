import React, { useState, useEffect } from 'react';
import { BarChart3, Package, ShoppingCart, Users, TrendingUp, AlertCircle, LogOut, Menu, X, FileText, Truck, Plus, Search, Edit, Trash2, Download, DollarSign, Eye, ChevronRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';

// Sample initial data
const initialProducts = [
  { id: 1, name: 'Rice 1kg', category: 'Grains', price: 150, cost: 100, stock: 45, reorderLevel: 20, supplier: 'AgriSupply Ltd', image: '🌾' },
  { id: 2, name: 'Cooking Oil 2L', category: 'Oils', price: 350, cost: 250, stock: 8, reorderLevel: 15, supplier: 'FreshMart', image: '🛢️' },
  { id: 3, name: 'Sugar 1kg', category: 'Sweeteners', price: 120, cost: 80, stock: 60, reorderLevel: 25, supplier: 'AgriSupply Ltd', image: '🍬' },
  { id: 4, name: 'Maize Flour 2kg', category: 'Grains', price: 180, cost: 120, stock: 35, reorderLevel: 20, supplier: 'MillCo', image: '🌽' },
  { id: 5, name: 'Tea Leaves 250g', category: 'Beverages', price: 80, cost: 50, stock: 5, reorderLevel: 10, supplier: 'FreshMart', image: '🍵' },
  { id: 6, name: 'Milk 1L', category: 'Dairy', price: 110, cost: 70, stock: 25, reorderLevel: 15, supplier: 'DairyFresh', image: '🥛' },
];

const initialCustomers = [
  { id: 1, name: 'John Kamau', phone: '0712345678', email: 'john@example.com', totalPurchases: 15000, visits: 24 },
  { id: 2, name: 'Mary Wanjiku', phone: '0723456789', email: 'mary@example.com', totalPurchases: 8500, visits: 12 },
  { id: 3, name: 'Peter Omondi', phone: '0734567890', email: 'peter@example.com', totalPurchases: 12000, visits: 18 },
];

const initialSuppliers = [
  { id: 1, name: 'AgriSupply Ltd', contact: 'David Mwangi', phone: '0701234567', email: 'info@agrisupply.com', products: 8 },
  { id: 2, name: 'FreshMart', contact: 'Sarah Njeri', phone: '0712345678', email: 'sales@freshmart.com', products: 5 },
  { id: 3, name: 'MillCo', contact: 'James Otieno', phone: '0723456789', email: 'orders@millco.com', products: 3 },
];

const SokoManager = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeModule, setActiveModule] = useState('dashboard');
  const [products, setProducts] = useState(initialProducts);
  const [customers, setCustomers] = useState(initialCustomers);
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [sales, setSales] = useState([]);
  const [cart, setCart] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(null);

  // Authentication
  const handleLogin = (role) => {
    setCurrentUser({ name: role === 'admin' ? 'Admin User' : 'Cashier User', role });
    setShowNotification({ type: 'success', message: `Welcome back! Logged in as ${role}` });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveModule('dashboard');
    setCart([]);
  };

  // Notification system
  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => setShowNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  // Product operations
  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now(), image: '📦' };
    setProducts([...products, newProduct]);
    setShowNotification({ type: 'success', message: 'Product added successfully!' });
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...updatedProduct, id } : p));
    setShowNotification({ type: 'success', message: 'Product updated successfully!' });
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    setShowNotification({ type: 'success', message: 'Product deleted successfully!' });
  };

  // Sales operations
  const addToCart = (product, quantity) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const completeSale = (customer) => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const profit = cart.reduce((sum, item) => sum + ((item.price - item.cost) * item.quantity), 0);
    const newSale = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: cart,
      total,
      profit,
      customer: customer || 'Walk-in Customer',
      cashier: currentUser.name
    };
    
    setSales([...sales, newSale]);
    
    // Update stock
    cart.forEach(item => {
      setProducts(products.map(p => 
        p.id === item.id ? { ...p, stock: p.stock - item.quantity } : p
      ));
    });
    
    setCart([]);
    setShowNotification({ type: 'success', message: `🎉 Sale completed! Total: KES ${total.toLocaleString()}` });
  };

  // Calculate metrics
  const lowStockProducts = products.filter(p => p.stock <= p.reorderLevel);
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);
  const todaySales = sales.filter(s => new Date(s.date).toDateString() === new Date().toDateString());
  const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);
  const yesterdaySales = sales.filter(s => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return new Date(s.date).toDateString() === yesterday.toDateString();
  });
  const yesterdayRevenue = yesterdaySales.reduce((sum, sale) => sum + sale.total, 0);
  const revenueChange = yesterdayRevenue > 0 ? ((todayRevenue - yesterdayRevenue) / yesterdayRevenue * 100).toFixed(1) : 0;

  // Login Screen
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="relative bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md transform hover:scale-105 transition-all duration-300">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
              <ShoppingCart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              SokoManager
            </h1>
            <p className="text-gray-500 font-medium">Smart Market Management System</p>
          </div>
          
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleLogin('admin')}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-center">
                <span className="mr-2">👨‍💼</span>
                Login as Admin
              </div>
            </button>
            <button
              onClick={() => handleLogin('cashier')}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-center">
                <span className="mr-2">💼</span>
                Login as Cashier
              </div>
            </button>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm text-gray-600">Demo Mode Active</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Notification */}
      {showNotification && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl transform transition-all duration-300 ${
          showNotification.type === 'success' 
            ? 'bg-gradient-to-r from-green-500 to-green-600' 
            : 'bg-gradient-to-r from-red-500 to-red-600'
        } text-white`}>
          <div className="flex items-center">
            <div className="mr-3">
              {showNotification.type === 'success' ? '✓' : '✕'}
            </div>
            <div className="font-medium">{showNotification.message}</div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mr-3 shadow-md">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">SokoManager</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Smart Market System</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right mr-2">
                <p className="text-sm font-semibold text-gray-900">{currentUser.name}</p>
                <p className="text-xs text-gray-500">{currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                {currentUser.name.charAt(0)}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
            
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block lg:w-64 flex-shrink-0`}>
            <div className="bg-white rounded-2xl shadow-sm p-3 space-y-1">
              <NavItem icon={BarChart3} label="Dashboard" active={activeModule === 'dashboard'} onClick={() => setActiveModule('dashboard')} />
              <NavItem icon={Package} label="Products" active={activeModule === 'products'} onClick={() => setActiveModule('products')} />
              <NavItem icon={ShoppingCart} label="Sales & POS" active={activeModule === 'sales'} onClick={() => setActiveModule('sales')} badge={cart.length > 0 ? cart.length : null} />
              <NavItem icon={Users} label="Customers" active={activeModule === 'customers'} onClick={() => setActiveModule('customers')} />
              <NavItem icon={Truck} label="Suppliers" active={activeModule === 'suppliers'} onClick={() => setActiveModule('suppliers')} />
              <NavItem icon={FileText} label="Reports" active={activeModule === 'reports'} onClick={() => setActiveModule('reports')} />
            </div>
            
            {lowStockProducts.length > 0 && (
              <div className="mt-4 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-orange-900 text-sm">Low Stock Alert</h3>
                    <p className="text-xs text-orange-700 mt-1">{lowStockProducts.length} products need restocking</p>
                    <button 
                      onClick={() => setActiveModule('products')}
                      className="mt-2 text-xs text-orange-600 font-semibold hover:text-orange-700 flex items-center"
                    >
                      View Products <ChevronRight className="w-3 h-3 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </nav>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {activeModule === 'dashboard' && (
              <Dashboard 
                products={products} 
                sales={sales} 
                todayRevenue={todayRevenue}
                totalRevenue={totalRevenue}
                totalProfit={totalProfit}
                lowStockProducts={lowStockProducts}
                revenueChange={revenueChange}
              />
            )}
            {activeModule === 'products' && (
              <ProductsModule 
                products={products} 
                onAdd={addProduct}
                onUpdate={updateProduct}
                onDelete={deleteProduct}
                userRole={currentUser.role}
              />
            )}
            {activeModule === 'sales' && (
              <SalesModule 
                products={products}
                cart={cart}
                customers={customers}
                onAddToCart={addToCart}
                onRemoveFromCart={removeFromCart}
                onCompleteSale={completeSale}
              />
            )}
            {activeModule === 'customers' && (
              <CustomersModule customers={customers} />
            )}
            {activeModule === 'suppliers' && (
              <SuppliersModule suppliers={suppliers} />
            )}
            {activeModule === 'reports' && (
              <ReportsModule sales={sales} products={products} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

// Navigation Item Component
const NavItem = ({ icon: Icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105' 
        : 'text-gray-700 hover:bg-gray-50 hover:transform hover:scale-102'
    }`}
  >
    <div className="flex items-center">
      <Icon className="w-5 h-5 mr-3" />
      <span className="font-medium">{label}</span>
    </div>
    {badge && (
      <span className="w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
        {badge}
      </span>
    )}
  </button>
);

// Dashboard Module
const Dashboard = ({ products, sales, todayRevenue, totalRevenue, totalProfit, lowStockProducts, revenueChange }) => {
  const stats = [
    { 
      label: 'Today Revenue', 
      value: `KES ${todayRevenue.toLocaleString()}`, 
      icon: DollarSign, 
      color: 'from-green-500 to-emerald-600',
      change: revenueChange,
      changeType: revenueChange >= 0 ? 'up' : 'down'
    },
    { 
      label: 'Total Sales', 
      value: sales.length, 
      icon: ShoppingCart, 
      color: 'from-blue-500 to-blue-600',
      subtext: `${sales.filter(s => new Date(s.date).toDateString() === new Date().toDateString()).length} today`
    },
    { 
      label: 'Total Products', 
      value: products.length, 
      icon: Package, 
      color: 'from-purple-500 to-purple-600',
      subtext: `${products.reduce((sum, p) => sum + p.stock, 0)} units in stock`
    },
    { 
      label: 'Total Profit', 
      value: `KES ${totalProfit.toLocaleString()}`, 
      icon: TrendingUp, 
      color: 'from-orange-500 to-red-600',
      subtext: 'All time'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Recent Sales</h3>
            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="space-y-3">
            {sales.slice(-5).reverse().map(sale => (
              <div key={sale.id} className="flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold mr-4">
                    {sale.customer.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{sale.customer}</p>
                    <p className="text-sm text-gray-500">{new Date(sale.date).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">KES {sale.total.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{sale.items.length} items</p>
                </div>
              </div>
            ))}
            {sales.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">No sales yet. Start selling to see data here.</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold mb-1">Low Stock Alert</h3>
              <p className="text-orange-100 text-sm">Products need attention</p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-3 mt-6">
            {lowStockProducts.slice(0, 4).map(product => (
              <div key={product.id} className="flex justify-between items-center p-3 bg-white bg-opacity-10 rounded-lg backdrop-blur">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-orange-100">{product.category}</p>
                </div>
                <span className="px-3 py-1 bg-white text-orange-600 rounded-full text-sm font-bold">
                  {product.stock}
                </span>
              </div>
            ))}
            {lowStockProducts.length === 0 && (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Package className="w-6 h-6" />
                </div>
                <p className="text-white text-sm">All products well stocked! 🎉</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Stat Card Component
const StatCard = ({ label, value, icon: Icon, color, change, changeType, subtext }) => (
  <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {change !== undefined && (
        <div className={`flex items-center px-2 py-1 rounded-lg text-xs font-semibold ${
          changeType === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {changeType === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {Math.abs(change)}%
        </div>
      )}
    </div>
    <div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
    </div>
  </div>
);

// Products Module
const ProductsModule = ({ products, onAdd, onUpdate, onDelete, userRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '', category: '', price: '', cost: '', stock: '', reorderLevel: '', supplier: ''
  });

  const categories = ['all', ...new Set(products.map(p => p.category))];
  const filteredProducts = products.filter(p => 
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (selectedCategory === 'all' || p.category === selectedCategory)
  );

  const handleSubmit = () => {
    if (!formData.name || !formData.category || !formData.price || !formData.cost || !formData.stock || !formData.reorderLevel || !formData.supplier) {
      alert('Please fill in all fields');
      return;
    }
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      cost: parseFloat(formData.cost),
      stock: parseInt(formData.stock),
      reorderLevel: parseInt(formData.reorderLevel)
    };
    
    if (editingProduct) {
      onUpdate(editingProduct.id, productData);
      setEditingProduct(null);
    } else {
      onAdd(productData);
    }
    
    setFormData({ name: '', category: '', price: '', cost: '', stock: '', reorderLevel: '', supplier: '' });
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData(product);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Product Management</h2>
          <p className="text-gray-500 mt-1">Manage your inventory and products</p>
        </div>
        {userRole === 'admin' && (
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingProduct(null);
              setFormData({ name: '', category: '', price: '', cost: '', stock: '', reorderLevel: '', supplier: '' });
            }}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-semibold"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Product
          </button>
        )}
      </div>

      {showForm && userRole === 'admin' && (
        <div className="bg-white rounded-2xl shadow-sm p-6 border-2 border-blue-100">
          <h3 className="text-xl font-bold mb-6 text-gray-900">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            <input
              type="number"
              placeholder="Selling Price (KES)"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min="0"
              step="0.01"
            />
            <input
              type="number"
              placeholder="Cost Price (KES)"
              value={formData.cost}
              onChange={(e) => setFormData({...formData, cost: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min="0"
              step="0.01"
            />
            <input
              type="number"
              placeholder="Stock Quantity"
              value={formData.stock}
              onChange={(e) => setFormData({...formData, stock: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min="0"
            />
            <input
              type="number"
              placeholder="Reorder Level"
              value={formData.reorderLevel}
              onChange={(e) => setFormData({...formData, reorderLevel: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min="0"
            />
            <input
              type="text"
              placeholder="Supplier"
              value={formData.supplier}
              onChange={(e) => setFormData({...formData, supplier: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all md:col-span-2"
            />
            <div className="md:col-span-2 flex gap-3">
              <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-semibold shadow-lg"
              >
                {editingProduct ? 'Update' : 'Add'} Product
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingProduct(null);
                  setFormData({ name: '', category: '', price: '', cost: '', stock: '', reorderLevel: '', supplier: '' });
                }}
                className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map(product => (
            <div key={product.id} className="border-2 border-gray-100 rounded-xl p-5 hover:border-blue-500 hover:shadow-lg transition-all">
              <div className="flex justify-between items-start mb-3">
                <div className="text-4xl">{product.image}</div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                  product.stock <= product.reorderLevel 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {product.stock} in stock
                </div>
              </div>
              <h4 className="font-bold text-gray-900 text-lg mb-1">{product.name}</h4>
              <p className="text-sm text-gray-500 mb-3">{product.category}</p>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-xl font-bold text-blue-600">KES {product.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Profit</p>
                  <p className="text-sm font-semibold text-green-600">KES {product.price - product.cost}</p>
                </div>
              </div>
              {userRole === 'admin' && (
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(product)}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Sales Module
const SalesModule = ({ products, cart, customers, onAddToCart, onRemoveFromCart, onCompleteSale }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [quantity, setQuantity] = useState({});

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) && p.stock > 0
  );

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartProfit = cart.reduce((sum, item) => sum + ((item.price - item.cost) * item.quantity), 0);

  const handleAddToCart = (product) => {
    const qty = quantity[product.id] || 1;
    if (qty > product.stock) {
      alert('Insufficient stock');
      return;
    }
    onAddToCart(product, qty);
    setQuantity({...quantity, [product.id]: 1});
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Point of Sale</h2>
        <p className="text-gray-500 mt-1">Fast checkout and sales processing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products to add to cart..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
              {filteredProducts.map(product => (
                <div key={product.id} className="border-2 border-gray-100 rounded-xl p-4 hover:border-blue-500 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{product.image}</span>
                      <div>
                        <h4 className="font-bold text-gray-900">{product.name}</h4>
                        <p className="text-xs text-gray-500">{product.category}</p>
                      </div>
                    </div>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                      {product.stock} left
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-bold text-blue-600">KES {product.price}</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity[product.id] || 1}
                      onChange={(e) => setQuantity({...quantity, [product.id]: parseInt(e.target.value) || 1})}
                      className="w-16 px-3 py-2 border-2 border-gray-200 rounded-lg text-center font-semibold"
                    />
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-semibold shadow-md"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Current Sale</h3>
            
            <select
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              className="w-full px-4 py-3 border-2 border-white border-opacity-20 rounded-xl mb-4 bg-white bg-opacity-10 backdrop-blur text-white font-medium"
            >
              <option value="" className="text-gray-900">Walk-in Customer</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.name} className="text-gray-900">{customer.name}</option>
              ))}
            </select>

            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center p-3 bg-white bg-opacity-10 backdrop-blur rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-xs text-blue-100">{item.quantity} × KES {item.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">KES {item.price * item.quantity}</span>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="w-8 h-8 bg-red-500 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {cart.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-white bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <p className="text-blue-100">Cart is empty</p>
                  <p className="text-xs text-blue-200 mt-1">Add products to start</p>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t-2 border-white border-opacity-20 pt-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-blue-100">Subtotal:</span>
                  <span className="font-semibold">KES {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-blue-100">Profit:</span>
                  <span className="font-semibold text-green-300">KES {cartProfit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white border-opacity-20">
                  <span className="text-lg font-bold">Total:</span>
                  <span className="text-3xl font-bold">KES {cartTotal.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => onCompleteSale(selectedCustomer)}
                  className="w-full px-6 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all font-bold text-lg shadow-xl mt-4"
                >
                  Complete Sale
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Customers Module
const CustomersModule = ({ customers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Customer Management</h2>
        <p className="text-gray-500 mt-1">Manage and track your customer relationships</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search customers by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCustomers.map(customer => (
            <div key={customer.id} className="border-2 border-gray-100 rounded-xl p-5 hover:border-blue-500 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {customer.name.charAt(0)}
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                  {customer.visits} visits
                </span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">{customer.name}</h3>
              <p className="text-sm text-gray-500 mb-1">📞 {customer.phone}</p>
              <p className="text-sm text-gray-500 mb-3">✉️ {customer.email}</p>
              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Total Purchases</p>
                <p className="text-xl font-bold text-green-600">KES {customer.totalPurchases.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Suppliers Module
const SuppliersModule = ({ suppliers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredSuppliers = suppliers.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Supplier Management</h2>
        <p className="text-gray-500 mt-1">Manage your supplier relationships and contacts</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSuppliers.map(supplier => (
            <div key={supplier.id} className="border-2 border-gray-100 rounded-xl p-5 hover:border-blue-500 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white">
                  <Truck className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                  {supplier.products} products
                </span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">{supplier.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{supplier.contact}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <span className="mr-2">📞</span>
                  <span>{supplier.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <span className="mr-2">✉️</span>
                  <span className="truncate">{supplier.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Reports Module
const ReportsModule = ({ sales, products }) => {
  const [reportType, setReportType] = useState('daily');
  
  const today = new Date().toDateString();
  const thisWeekStart = new Date();
  thisWeekStart.setDate(thisWeekStart.getDate() - 7);
  const thisMonthStart = new Date();
  thisMonthStart.setDate(1);

  const dailySales = sales.filter(s => new Date(s.date).toDateString() === today);
  const weeklySales = sales.filter(s => new Date(s.date) >= thisWeekStart);
  const monthlySales = sales.filter(s => new Date(s.date) >= thisMonthStart);

  const getCurrentSales = () => {
    switch(reportType) {
      case 'daily': return dailySales;
      case 'weekly': return weeklySales;
      case 'monthly': return monthlySales;
      default: return sales;
    }
  };

  const currentSales = getCurrentSales();
  const totalRevenue = currentSales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfit = currentSales.reduce((sum, sale) => sum + sale.profit, 0);
  const totalTransactions = currentSales.length;
  const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  const topProducts = products
    .map(product => {
      const soldQuantity = currentSales.reduce((sum, sale) => {
        const item = sale.items.find(i => i.id === product.id);
        return sum + (item ? item.quantity : 0);
      }, 0);
      return { ...product, soldQuantity, revenue: soldQuantity * product.price };
    })
    .filter(p => p.soldQuantity > 0)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Sales Reports & Analytics</h2>
          <p className="text-gray-500 mt-1">Track performance and insights</p>
        </div>
        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          className="px-6 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
        >
          <option value="daily">📅 Daily Report</option>
          <option value="weekly">📊 Weekly Report</option>
          <option value="monthly">📈 Monthly Report</option>
          <option value="all">🌐 All Time</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white">
          <p className="text-green-100 text-sm mb-2">Total Revenue</p>
          <p className="text-4xl font-bold mb-1">KES {totalRevenue.toLocaleString()}</p>
          <p className="text-green-100 text-xs">{reportType} period</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
          <p className="text-blue-100 text-sm mb-2">Total Profit</p>
          <p className="text-4xl font-bold mb-1">KES {totalProfit.toLocaleString()}</p>
          <p className="text-blue-100 text-xs">{((totalProfit / totalRevenue) * 100 || 0).toFixed(1)}% margin</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
          <p className="text-purple-100 text-sm mb-2">Transactions</p>
          <p className="text-4xl font-bold mb-1">{totalTransactions}</p>
          <p className="text-purple-100 text-xs">Total sales</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
          <p className="text-orange-100 text-sm mb-2">Avg. Sale</p>
          <p className="text-4xl font-bold mb-1">KES {averageTransaction.toFixed(0)}</p>
          <p className="text-orange-100 text-xs">Per transaction</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">🏆 Top Selling Products</h3>
          </div>
          <div className="space-y-3">
            {topProducts.map((product, idx) => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold text-white shadow-md ${
                    idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                    idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                    idx === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                    'bg-gradient-to-br from-blue-400 to-blue-600'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.soldQuantity} units sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">KES {product.revenue.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">revenue</p>
                </div>
              </div>
            ))}
            {topProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">No sales data available</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Recent Transactions</h3>
            <button className="flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {currentSales.slice(-10).reverse().map(sale => (
              <div key={sale.id} className="p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-gray-900">{sale.customer}</p>
                    <p className="text-xs text-gray-500">{new Date(sale.date).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">KES {sale.total.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Profit: KES {sale.profit}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                  <span>{sale.items.length} items</span>
                  <span>By {sale.cashier}</span>
                </div>
              </div>
            ))}
            {currentSales.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">No transactions in this period</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SokoManager;