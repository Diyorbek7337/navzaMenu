


import { MdOutlineShoppingCart } from "react-icons/md";
import "./card.css"

export function Card({ image, title, price, description, rating, deliveryTime}) {
  return (
   <div className="relative w-70 h-100 rounded-3xl overflow-hidden ">
      {/* Background gradient */}
      <div className="absolute inset-0 cardBox" />
      
      {/* Glassmorphism background */}
      <div className="absolute inset-0 backdrop-blur-xl glassBox" />
      
      {/* Product image floating on top */}
      <div className="relative z-10 p-6 cardImgBox">
        <div className="w-full h-48 rounded-2xl overflow-hidden  transform hover:scale-105 transition-transform ">
          <img
            src={image}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Content box with glassmorphism effect */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="backdrop-blur-md bg-white/20 border-t border-white/30 rounded-t-3xl p-6">
          {/* Rating and delivery time */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-sm">★</span>
              <span className="text-black/100 text-sm">{rating}</span>
            </div>
            <span className="text-black/70 text-sm">{deliveryTime}</span>
          </div>
          
          {/* Title and description */}
          <div className="mb-4">
            <h3 className="text-white text-lg font-semibold mb-1">{title}</h3>
            <p className="text-white/70 text-sm line-clamp-2">{description}</p>
          </div>
          
          {/* Price and order button */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-white text-xl font-bold">{price}</span>
              
            </div>
            
            <button 
              className="bg-white/90 hover:bg-white text-black rounded-full px-6 py-2 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <MdOutlineShoppingCart />
              Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}