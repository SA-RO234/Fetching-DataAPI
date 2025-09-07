

import { ShoppingCart } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const CardContainer = () => {
      const [data , setData] = useState([]);
  const [loading , setLoading]  = useState(true);
  var AllProcuct =  JSON.parse(localStorage.getItem("ProductCart")) || [];
  useEffect(()=> {
   const FetchData =  async ()=>{
      try {
           const response =  await fetch("https://fakestoreapi.com/products");
           const data = await response.json();
               setData(data);
               setLoading(true);
      } catch (err) {
         console.log(" Wrong during fetching Data ! ".err);
      }finally{
            setLoading(false);
      }
   }
      FetchData();
   },[]);

   const handleAddtocart = (Product) =>{
           
       const exits = AllProcuct.find((item)=> item.id == Product.id);
        if(exits){
            toast.warning("This Product Already in Cart !");
          return ;
        }

    AllProcuct.push({...Product, quantity: 1});
    localStorage.setItem("ProductCart", JSON.stringify(AllProcuct));
    toast.success("Add to Cart SuccessFuly !");
}
  return (
    <>
    <ToastContainer position="top-right" />
      <div className="select-none w-full "> 
        <div className='w-[85%] mx-auto flex-inline justify-between gap-5'>
     <h1 className='text-[100px] font-bold text-white text-center' >Product Shoping</h1>
       <Link to="/cartProduct"  className='text-white flex gap-3  w-[150px] cursor-pointer bg-yellow-500 rounded-4xl px-5 py-2 items-center text-3xl font-bold ' > <ShoppingCart /> Cart</Link>
    </div>
     <div className="card-container w-[85%] mx-auto flex flex-wrap gap-10 justify-center items-center">
    {
       loading ? ( 
       <span className="loading loading-dots bg-red-700  text-red-700 loading-xl"></span> 

       ):(
       data.map((item)=> (
            <div className="card-item w-[300px] h-[500px] text-white border-2 border-white p-[20px] rounded-[20px]">
                  <img src={item.image} className='w-full h-[300px] object-cover object-top' alt="" />
                  <h1 className="title text-2xl font-bold ">{item.title.slice(0,20)}</h1>
                  <p className='text-2xl'>$ <span className='bg-red-700' >{item.price}</span> {}</p>
                  <div className='w-full pt-10 flex justify-between items-center '>
                    <Link to={`/productDetail/${item.id}`}  className='py-2 px-5 text-xl font-bold text-white
                          bg-sky-700 cursor-pointer rounded-3xl' >Detail</Link>
                    <button onClick={()=> handleAddtocart(item)}  type="button" className='py-2 px-5 text-xl font-bold text-white
                       bg-red-700 cursor-pointer rounded-3xl'>Add to Cart</button>
                  </div>
            </div>
       )))
    }
       </div>
     </div>
      </>
  )
}

export default CardContainer