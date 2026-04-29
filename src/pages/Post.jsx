import React, { useEffect, useState } from "react";
import axios from "axios";
import { Loader2, PackagePlus } from "lucide-react";

export default function AddProduct() {
    const [title, setTitle]= useState("");
        const [price, setPrice]= useState("");
        const[success,setSuccess]=useState(false);
        const [loading , setLoading]=useState(false);
        const [error,setError]=useState(false);


      
            const postProduct = async(e)=>{
                e.preventDefault();
           
                

                if (!title || !price){
                    setError(true);
                    setSuccess(false);
                    return;
                }
                setLoading(true);
                try{
                    const res = await axios.post("https://dummyjson.com/products/add", {
                        title,
                        price: Number(price),

                    });
                    console.log(res);
                    setSuccess(true);
                     setTimeout(() => {
                    setSuccess(false)
                },5000);
                    setLoading(false);
                    setError(false)
                    setTitle("");
                    setPrice("");
                }catch(err){
                    console.log(err);
                      setTimeout(() => {
                    setSuccess(false)
                },5000);
                    setLoading(false);
                }
            };
       
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-black text-white p-3 rounded-2xl">
            <PackagePlus size={22} />
          </div>
          <h1 className="text-2xl font-bold">Add New Product</h1>
        </div>

        <form onSubmit={postProduct} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Product Title
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter product name"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">Price</label>
            <input
            type="number"
            value={price}
             onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
         {success &&(
             <div className="bg-green-600 px-5 py-2 flex text-left">
            <p className="text-white">Product added successfully</p>
          </div>

         )}
         {error &&(
             <div className="bg-red-600 px-5 py-2 rounded-2xl flex text-left">
            <p className="text-white  italic">Please fill the form</p>
          </div>
             )}

          <button
            type="submit"
            className="w-full flex items-center cursor-pointer justify-center gap-2 bg-black text-white py-3 rounded-2xl hover:bg-gray-800 transition disabled:opacity-70"
          >
           {loading ? (
            <Loader2 size={18} className="animate-spin" />
           ):(
            "Add product"

           )}
                        
           
          </button>
        </form>
      </div>
    </div>
  );
}