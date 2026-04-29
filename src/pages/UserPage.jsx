import React, { useEffect, useState } from "react";
import axios from "axios";
// import { Loader2, PackagePlus } from "lucide-react";
import { BookText } from "lucide-react";


export default function UserPage() {        const [error,setError]=useState(false);

    const [title, setTitle]= useState("");
        const [price, setPrice]= useState("");
        const [password,setPassword]= useState("");
        const[success,setSuccess]=useState(false);
        const [loading , setLoading]=useState(false);

      
            const postProduct = async(e)=>{
                e.preventDefault();
                

                if (!title || !price){
                    setError(true);
                    setSuccess(false);
                    return;
                }
                setLoading(true);
                try{
                    const res = await axios.post("https://dummyjson.com/users/add", {
                        title,
                        price: Number(price),

                    });
                    console.log(res);
                    setSuccess(true);
                    setLoading(false);
                    setError(false)
                    setTitle("");
                    setPrice("");
                    setPassword("");
                }catch(err){
                    console.log(err);
                    setSuccess(false);
                    setLoading(false);
                }
            };
       
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-600 text-white p-3 rounded-2xl">
            {/* <PackagePlus size={22} /> */}

            <BookText className="bg-blue-600 text-white" size={25}/>
          </div >
          <h1 className="text-2xl  text-blue-700 font-bold">Welcome Back</h1>
         
        </div>

        <form onSubmit={postProduct} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-black">
              Name
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Full name"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-black">Email</label>
            <input
            type="text"
            value={price}
             onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter your E-mail"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
            <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-black">
              Password
            </label>
            <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
              type="number"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
           {/* <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Phone Number
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
           <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Date of Birth
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
           <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Gender
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
           <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Address
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>
           <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Password
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div> */}
           {/* <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Department
            </label>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter Your Password"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div> */}

         {success &&(
             <div className="bg-green-600 px-5 py-2 flex text-left">
            <p className="text-white">Product added successfully</p>
          </div>

         )}
         {error &&(
             <div className="bg-red-600 px-5 py-2 flex text-left">
            <p className="text-white italic">Please fill the form</p>
          </div>
             )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white hover:italic  hover:cursor-pointer py-3 rounded-2xl hover:bg-black transition disabled:opacity-70"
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