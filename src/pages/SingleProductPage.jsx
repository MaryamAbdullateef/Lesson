import React, { useEffect, useState } from "react";
import { Star, ShoppingCart, Truck, ShieldCheck } from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";


export default function SingleProductPage() {
  const [product, setProduct]= useState(null);
  const {id}= useParams();

  //https://dummyjson.com/products/1

  useEffect(()=>{
    const getSingleProduct= async()=>{
      try{
        const res =  await axios (`https://dummyjson.com/products/${id}`)
        console.log(res.data);
        setProduct(res.data);

      }catch (err){
        console.error(err)
      }
    };
    getSingleProduct();
  },[]);
  if (!product){
    return
  }
 
  

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <div>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <img
              src={product.images}
              alt={product.title}
              className="w-full h-125 object-cover"
            />
          </div>

          <div className="flex gap-4 mt-4">
            <img
              src={product.thumbnail}
              alt="thumbnail"
              className="w-24 h-24 object-cover rounded-xl cursor-pointer border-2"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
            <p className="text-gray-600 mt-4">{product.description}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center text-yellow-400">
              <Star size={18} fill="currentColor" />
              <span className="ml-2 text-gray-700 text-sm">
                {product.rating} / 5
              </span>
            </div>
            <span className="text-sm text-gray-500">
              ({product.reviews.length} reviews)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-3xl font-bold text-gray-900">${product.price}</p>
            <p className="text-lg text-gray-400 line-through">
              ${product.price}
            </p>
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
              -{Math.round(product.discountPercentage)}%
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-xl overflow-hidden">
              <button className="px-4 py-2 bg-gray-100">-</button>
              <span className="px-6">1</span>
              <button className="px-4 py-2 bg-gray-100">+</button>
            </div>

            <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition">
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm">
              <Truck size={20} />
              <p className="text-sm text-gray-600">
                {product.shippingInformation}
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm">
              <ShieldCheck size={20} />
              <p className="text-sm text-gray-600">
                {product.warrantyInformation}
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm mt-6">
            <h2 className="text-xl font-semibold mb-4">Customer Reviews</h2>
            <div className="space-y-4">
              {product.reviews.map((review, index) => (
                <div key={index} className="border-b pb-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{review.reviewerName}</p>
                    <span className="text-yellow-400 text-sm">
                      {"★".repeat(review.rating)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
