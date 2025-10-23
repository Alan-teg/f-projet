import React, { useState, useEffect } from 'react';
import { ChevronRight, Minus, Plus, ChevronDown, MoreHorizontal } from 'lucide-react';
import img1 from "../assets/images/img1.png";
import { useParams } from "react-router-dom";
import { useCart } from './CartContext'; // Importer le hook

const ReviewCard = ({ name, verified, rating, review, date }) => {
  return (
    <div className="bg-white border rounded-lg p-6">
      <div className="flex justify-between items-start mb-3">
        <button className="text-gray-400">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <span className="font-semibold text-sm">{name}</span>
        {verified && (
          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        )}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-3">{review}</p>
      <p className="text-gray-400 text-xs">Posted on {date}</p>
    </div>
  );
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart(); // Utiliser le contexte
  
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('rating');

  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Erreur lors de la récupération du produit :", error);
      }
    };
    fetchProduct();
  }, [id]);

  // Fonction pour ajouter au panier avec quantité
  const handleAddToCart = () => {
    if (product) {
      // Ajouter plusieurs fois selon la quantité
      for (let i = 0; i < quantity; i++) {
        addToCart({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          size: selectedSize
        });
      }
    }
  };

  const reviews = [
    { name: 'Samantha D.', verified: true, rating: 4.5, review: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt!", date: 'August 14, 2023' },
    { name: 'Alex M.', verified: true, rating: 4, review: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UX/UI designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.", date: 'August 15, 2023' },
    { name: 'Ethan R.', verified: true, rating: 3.5, review: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt!", date: 'August 16, 2023' },
    { name: 'Olivia P.', verified: true, rating: 4, review: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.", date: 'August 17, 2023' },
    { name: 'Liam K.', verified: true, rating: 4, review: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.", date: 'August 18, 2023' },
    { name: 'Ava H.', verified: true, rating: 4.5, review: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.", date: 'August 19, 2023' }
  ];

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Chargement du produit...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span>Shop</span>
          <ChevronRight className="w-4 h-4" />
          <span>{product.category}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-black">{product.title}</span>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.image || img1}
                alt={product.title}
                className="w-50 h-50 object-contain"
              />
            </div>
          </div>
          
          <div>
            <h1 className="text-3xl font-black mb-3">{product.title}</h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm">{product.rating?.rate ?? 4.5}/5</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-bold">${product.price}</span>
              <span className="text-2xl text-gray-400 line-through">${(product.price * 1.2).toFixed(2)}</span>
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                -20%
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="border-t pt-6 mb-6">
              <p className="text-sm text-gray-600 mb-3">Choose Size</p>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-2 rounded-full text-sm ${
                      selectedSize === size
                        ? 'bg-black text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="flex gap-4">
                <div className="flex items-center bg-gray-100 rounded-full px-4">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 text-sm font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-black text-white rounded-full py-3 font-medium hover:bg-gray-800"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="border-b">
            <div className="flex gap-8">
              {['details', 'rating', 'faqs'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-medium ${
                    activeTab === tab ? 'border-b-2 border-black text-black' : 'text-gray-500'
                  }`}
                >
                  {tab === 'details' ? 'Product Details' : tab === 'rating' ? 'Rating & Reviews' : 'FAQs'}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'rating' && (
            <div className="py-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">
                  All Reviews <span className="text-gray-400 font-normal text-sm">(451)</span>
                </h2>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm">
                    <span>Latest</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium">
                    Write a Review
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {reviews.map((review, index) => (
                  <ReviewCard key={index} {...review} />
                ))}
              </div>
              <div className="text-center">
                <button className="px-12 py-3 border-2 border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50">
                  Load More Reviews
                </button>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="py-8 text-center text-gray-500">
              Product Details content coming soon...
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="py-8 text-center text-gray-500">
              FAQs content coming soon...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}