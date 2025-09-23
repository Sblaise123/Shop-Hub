// Main App Component
const EcommercePlatform = () => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(mockProducts);
  const [cart, dispatchCart] = useReducer(cartReducer, []);
  const [wishlist, setWishlist] = useState([]);
  const [currentView, setCurrentView] = useState('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const contextValue = {
    user,
    setUser,
    products,
    setProducts,
    cart,
    dispatchCart,
    wishlist,
    setWishlist,
    currentView,
    setCurrentView,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    viewMode,
    setViewMode
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-gray-50">
        <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="container mx-auto px-4 py-8">
          {currentView === 'home' && <HomePage />}
          {currentView === 'products' && <ProductsPage />}
          {currentView === 'cart' && <CartPage />}
          {currentView === 'checkout' && <CheckoutPage />}
          {currentView === 'login' && <AuthPage />}
          {currentView === 'profile' && <ProfilePage />}
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
};
export default EcommercePlatform;