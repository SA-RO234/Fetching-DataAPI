import React, { useEffect, useState } from 'react'
import { Heart, Search, ShoppingCart, Star, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useParams } from 'react-router-dom';
const ProductDetail = () => {
     const {id} =  useParams();
    const [Found , setFound] = useState();
    const [loading , setLoading] = useState(true);


    useEffect(()=>{
        const FetchData = async () =>{
               try {
                //   setLoading(true);
                  const response = await fetch("https://fakestoreapi.com/products");
                  const data = await response.json();
                  setFound(data.find((item) => String(item.id) === String(id)));
            
               } catch (error) {
                  console.log("Wrong Something During Fetching ...!");
               }finally{
                  setLoading(false);
               }
        }
        FetchData();
    },[id]);
  return (
     <div className=" mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h1 className='text-[100px] text-white font-bold'>Product Detail</h1>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center">
                <img
                  src={Found?.image}
                  alt="Reebok Zig Kinetica 3"
                  className="max-w-full max-h-full object-contain"
                />
              </div>

            
            </div>

            {/* Product Details */}
            <div className="space-y-6">

              {/* Product Title */}
              <h1 className="text-3xl font-bold text-gray-900">{Found?.title}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                 
                    <Star key={Found?.rating.rate} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  
                  <Star className="w-4 h-4 text-gray-300" />
                </div>
                <span className="text-sm text-gray-500">{Found?.rating.count}</span>
              </div>

              {/* Price */}
              <div className="text-4xl font-bold text-gray-900">$ {Found?.price}</div>
              

              {/* Discription */}
               <p className="dis">
                {Found?.description}
               </p>


              {/* Add to Cart */}
              <div className="flex space-x-3">
                <Button className="flex-1 bg-black text-white hover:bg-gray-800 h-12">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to cart
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12 bg-transparent">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>

              {/* Delivery Info */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Truck className="w-4 h-4" />
                <span>Free delivery on orders over $30.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default ProductDetail