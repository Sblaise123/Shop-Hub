// Header Component
const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  const { user, cart, currentView, setCurrentView, searchTerm, setSearchTerm } = useContext(AppContext);
  
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div 
            className="text-2xl font-bold text-blue-600 cursor-pointer"
            onClick={() => setCurrentView('home')}
          >
            ShopHub
          </div>

          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setCurrentView('products')}
                className={`px-3 py-2 rounded-md ${currentView === 'products' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                Products
              </button>
              
              <button
                onClick={() => setCurrentView('cart')}
                className="relative p-2 text-gray-600 hover:text-blue-600"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>

              {user ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentView('profile')}
                    className="flex items-center space-x-1 text-gray-600 hover:text-blue-600"
                  >
                    <User className="h-5 w-5" />
                    <span>{user.name}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setCurrentView('login')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              
              <button
                onClick={() => { setCurrentView('products'); setIsMenuOpen(false); }}
                className="text-left py-2 text-gray-600 hover:text-blue-600"
              >
                Products
              </button>
              
              <button
                onClick={() => { setCurrentView('cart'); setIsMenuOpen(false); }}
                className="flex items-center space-x-2 py-2 text-gray-600 hover:text-blue-600"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Cart ({cartItemsCount})</span>
              </button>

              {user ? (
                <button
                  onClick={() => { setCurrentView('profile'); setIsMenuOpen(false); }}
                  className="flex items-center space-x-2 py-2 text-gray-600 hover:text-blue-600"
                >
                  <User className="h-5 w-5" />
                  <span>{user.name}</span>
                </button>
              ) : (
                <button
                  onClick={() => { setCurrentView('login'); setIsMenuOpen(false); }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-center"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};