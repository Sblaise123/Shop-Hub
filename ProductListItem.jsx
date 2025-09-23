// Product List Item Component
const ProductListItem = ({ product }) => {
  const { cart, dispatchCart, wishlist, setWishlist } = useContext(AppContext);
  
  const isInWishlist = wishlist.some(item => item.id === product.id);
  const isInCart = cart.some(item => item.id === product.id);
  
  const toggleWishlist = () => {
    if (isInWishlist) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };
  
  const addToCart = () => {
    dispatchCart({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col md:flex-row gap-4">
      <div className="relative w-full md:w-32 h-32 flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded"
        />
        {product.originalPrice && (
          <div className="absolute top-1 left-1 bg-red-500 text-white px-1 py-0.5 text-xs font-bold rounded">
            SALE
          </div>
        )}
      </div>
      
      <div className="flex-1">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
            
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
            </div>
            
            <div className="flex flex-wrap gap-1 mb-2">
              {product.features?.map((feature, index) => (
                <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {feature}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-2">
            <div className="text-right">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-blue-600">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                )}
              </div>
              <span className="text-sm text-green-600">{product.inStock} in stock</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleWishlist}
                className={`p-2 rounded-full ${
                  isInWishlist ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'
                } hover:scale-110 transition-transform`}
              >
                <Heart className="h-4 w-4" fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>
              
              <button
                onClick={addToCart}
                disabled={product.inStock === 0}
                className={`py-2 px-4 rounded-md font-medium transition-colors ${
                  product.inStock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : isInCart
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {product.inStock === 0 ? 'Out of Stock' : isInCart ? 'In Cart' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListItem;