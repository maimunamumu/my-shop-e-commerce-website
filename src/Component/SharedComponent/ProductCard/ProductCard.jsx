import React from 'react';
import { FaStar, FaRegHeart, FaShoppingCart, FaEye } from 'react-icons/fa';
import { TbCurrencyTaka } from 'react-icons/tb';
import { Link } from 'react-router';

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white border border-gray-200 rounded-lg overflow-hidden relative shadow-sm hover:shadow-md transition-all">

      {/* Image section */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 flex items-center justify-center overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain transform group-hover:scale-110 transition-all duration-500"
        />

        {/* Hover buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button className="bg-gray-100 p-2 rounded-full shadow">
            <FaShoppingCart />
          </button>
          <button className="bg-gray-100 p-2 rounded-full shadow">
            <FaRegHeart />
          </button>
          <button
            className="bg-gray-100 p-2 rounded-full shadow"
          >
            <FaEye />
          </button>
        </div>
      </div>

      {/* Product info */}
      <Link to={`/shop/${product.id}`} className="block p-4">
        <p className="text-gray-400 text-sm">{product.categoryName}</p>

        <h3 className="font-semibold text-gray-700 text-base sm:text-lg mt-1 leading-tight">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex gap-1 py-2 text-orange-400 text-sm">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 text-base sm:text-lg">
          <p className="flex items-center font-semibold">
            {product.price}
            <TbCurrencyTaka />
          </p>
          <p className="line-through flex items-center text-gray-400 text-sm sm:text-base">
            {product.mrp}
            <TbCurrencyTaka />
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
