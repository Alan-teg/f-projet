import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext'; // Importer le hook

const ProductCard = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setvisibleCount] = useState(4);
  const [showAll, setshowAll] = useState(false);
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Utiliser le contexte

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products/");
        const data = await response.json();
        console.log(data);
        setProducts(data);
      } catch (error) {
        console.error("Erreur lors de la récupération", error);
      }
    };
    fetchProducts();
  }, []);

  const handleToggleView = () => {
    setvisibleCount(showAll ? 4 : products.length);
    setshowAll(!showAll);
  };

  const handleViewDetail = (id) => {
    navigate(`/products/${id}`);
  };

  // Fonction pour ajouter au panier
  const handleAddToCart = (e, product) => {
    e.stopPropagation(); // Éviter la navigation
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    });
  };

  return (
    <div className="px-4 py-12 mx-auto max-w-7xl">
      <h1 className="mb-12 text-4xl font-black tracking-tight text-center">NEW ARRIVALS</h1>

      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, visibleCount).map((product) => (
          <div key={product.id} className="flex flex-col p-6 bg-white rounded-lg shadow-sm">
            <img 
              onClick={() => handleViewDetail(product.id)}
              src={product.image} 
              alt={product.title}
              className="object-contain w-full h-48 mb-4 cursor-pointer"
            />
            <h3 className="mb-2 text-lg font-medium line-clamp-2">{product.title}</h3>
            <div className="flex items-center mb-2">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="ml-1 text-sm text-gray-600">
                {product.rating?.rate || '4.5'}
              </span>
            </div>
            <p className="mb-4 text-2xl font-bold">${product.price}</p>

            <button
              onClick={(e) => handleAddToCart(e, product)}
              className="px-4 py-2 text-white bg-black rounded-full hover:bg-gray-800"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          className="px-12 py-3 text-sm font-medium transition-colors border-2 border-gray-200 rounded-full hover:bg-gray-50"
          onClick={handleToggleView}
        >
          {showAll ? "View Less" : "View All"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;