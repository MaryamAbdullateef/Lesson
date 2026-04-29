import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigation } from 'react-router-dom'

const Generaluser = () => {
    const [users, setUsers] = useState([])
  useEffect(() =>  {
    const Profile = async () => {
    try{
        const res = await axios(`https://dummyjson.com/users`)
        setUsers(res.data.users)
    }catch(err){
        console.error(err)
        }
    }
    Profile();
  },[ ])
  // const navigation = useNavigation;
  // function Goto (){
  //   navigation(`/singleuser/${users.id}`)
  // }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="flex flex-wrap gap-6 justify-center">
        {users.map(user => (
          <div key={user.id} className="bg-white w-72 border-2 border-gray-300 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-150">

            {/* Header */}
            <div className="bg-blue-700 px-6 py-6 text-center">
              <div className="w-16 h-16 rounded-full border-4 border-white mx-auto flex items-center justify-center mb-3 bg-gray-400">
                <span className="text-white text-2xl font-blue tracking-tight">
                  {user.firstName[0]}{user.lastName[0]}
                </span>
              </div>
              <h2 className="text-white font-black text-xl uppercase tracking-widest">{user.firstName} {user.lastName}</h2>
              <p className="text-gray-400 text-xs font-bold tracking-widest mt-1">@{user.username}</p>
            </div>

            {/* Details */}
            <div className="px-6 py-4 space-y-2">
              {[
                { label: "Email", value: user.email },
                { label: "Phone", value: user.phone },
                { label: "Gender", value: user.gender },
                { label: "Age", value: user.age },
                { label: "Maiden Name", value: user.maidenName },
                { label: "Birth Date", value: user.birthDate },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center text-sm border-b-2 border-gray-100 pb-2 last:border-0">
                  <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">{label}</span>
                  <span className="text-gray-500 font-bold text-right max-w-36 truncate">{value}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="px-6 pb-6 pt-2">
              <Link to={`/singleuser/${user.id}`}>
              <button  className="w-full bg-black text-gray-500  hover:bg-white font-black uppercase tracking-widest text-sm py-3 border-2 border-black hover:text-black transition-colors duration-150">
                View Profile
              </button>

              </Link>
              
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Generaluser