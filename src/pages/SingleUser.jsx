import axios from "axios"
import React from "react"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const Singleuser = () => {

    const [singleUser , setSingleUser] = useState({})

    const {id} = useParams()

 useEffect(() => {
    const singleProfile = async () => {
        try {
            const singles = await axios(`https://dummyjson.com/users/${id}`) ;
            setSingleUser(singles.data)

        } catch (error) {
            console.log("error")
        }
    }
      singleProfile()
 }, [])

   if(!singleUser) {
     <p>loading</p>
   }
  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-6">

      <div className="w-full max-w-xl">

        {/* Top identity block */}
        <div className="bg-stone-900 rounded-3xl p-8 flex items-center gap-6 shadow-xl mb-4">
          <div className="w-20 h-20 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
            <span className="text-stone-900 text-2xl font-black">
              {singleUser.firstName}{singleUser.lastName}
            </span>
          </div>
          <div>
            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Member #{singleUser.id}</p>
            <h1 className="text-white text-2xl font-black leading-tight">
              {singleUser.firstName} {singleUser.lastName}
            </h1>
            <p className="text-stone-400 text-sm mt-0.5 italic">née {singleUser.maidenName}</p>
          </div>
        </div>

        {/* Username banner */}
        <div className="bg-amber-400 rounded-2xl px-6 py-3 flex items-center justify-between mb-4 shadow-md">
          <span className="text-stone-900 font-black text-sm uppercase tracking-widest">Username</span>
          <span className="text-stone-900 font-black text-sm">@{singleUser.username}</span>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-2 gap-4 mb-4">

          <div className="bg-white rounded-2xl p-5 shadow-md border border-stone-100">
            <p className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-2">Age</p>
            <p className="text-stone-900 text-3xl font-black">{singleUser.age}</p>
            <p className="text-stone-400 text-xs font-semibold mt-1">years old</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-md border border-stone-100">
            <p className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-2">Gender</p>
            <p className="text-stone-900 text-3xl font-black capitalize">{singleUser.gender}</p>
            <p className="text-stone-400 text-xs font-semibold mt-1 capitalize">{singleUser.gender}</p>
          </div>

        </div>

        {/* Contact block */}
        <div className="bg-white rounded-2xl shadow-md border border-stone-100 divide-y divide-stone-100 mb-4">

          <div className="flex items-center justify-between px-6 py-4">
            <p className="text-stone-400 text-xs font-bold uppercase tracking-widest">Email</p>
            <p className="text-stone-900 font-bold text-sm truncate max-w-48">{singleUser.email}</p>
          </div>

          <div className="flex items-center justify-between px-6 py-4">
            <p className="text-stone-400 text-xs font-bold uppercase tracking-widest">Phone</p>
            <p className="text-stone-900 font-bold text-sm">{singleUser.phone}</p>
          </div>

          <div className="flex items-center justify-between px-6 py-4">
            <p className="text-stone-400 text-xs font-bold uppercase tracking-widest">Birth Date</p>
            <p className="text-stone-900 font-bold text-sm">{singleUser.birthDate}</p>
          </div>

        </div>

        {/* Footer tag */}
        <div className="bg-stone-900 rounded-2xl px-6 py-4 flex items-center justify-between shadow-xl">
          <p className="text-stone-500 text-xs font-bold uppercase tracking-widest">Profile ID</p>
          {/* <p className="text-amber-400 font-black text-sm tracking-widest">#{singleUser.id.toString().padStart(4, '0')}</p> */}
        </div>

      </div>
    </div>
  )
}

export default Singleuser