import React from 'react'
import { useForm } from 'react-hook-form';
const Rhf = () => {

 let {register,handleSubmit,reset,formState:{error},}=useForm();
     

 let formSubmit=(data)=>{console.log(data)
    reset();
 }
 

  return (
   <div className="w-80 h-screen pl-4 pt-4">
      <form onSubmit={handleSubmit(formSubmit)} className="bg-amber-50 border rounded-2 p-6 flex flex-col w-100 gap-2">
       
        <input
         {...register("userName")}
          className="p-2  border rounded border-gray-400 "
          type="text"
          placeholder="username"
        />
        <input   
            {...register("userPass")}
          className="p-2  border rounded border-gray-400"
          type="password"
          placeholder="userPass"
        />
        <input  
            {...register("userEmail")}
          className="p-2  border rounded border-gray-400 "
          type="email"
          placeholder="Email"
        />
        <button className="border rounded p-2 w-60 bg-blue-500 text-white ">
          Create
        </button>
    
      </form>
     
      </div>
  )
}

export default Rhf
