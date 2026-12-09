import React, { useFrom , useState } from "react";

const Form = () => {
   
  const register=useFrom({});
     
  const handelSubmit=(e)=>{
    e.preventDefault();
   
     console.log(inpRef.current.productName.value)
     console.log(inpRef.current.password.value)
      console.log(inpRef.current.email.value)
  }    
  return (
    // <div className="w-80 h-screen pl-4 pt-4">
    //   <form onSubmit={handelSubmit} className="bg-amber-50 border rounded-2 p-6 flex flex-col w-100 gap-2">
       
    //     <input
    //       onChange={(e) => setFormDate({...formDate,productName:e.target.value})}
    //       className="p-2  border rounded border-gray-400 "
    //       type="text"
    //       placeholder="username"
    //     />
    //     <input  onChange={(e) => setFormDate({...formDate,password:e.target.value})}
    //       className="p-2  border rounded border-gray-400"
    //       type="password"
    //       placeholder="userPass"
    //     />
    //     <input onChange={(e) => setFormDate({...formDate,email:e.target.value})}
    //       className="p-2  border rounded border-gray-400 "
    //       type="email"
    //       placeholder="Email"
    //     />
    //     <button className="border rounded p-2 w-60 bg-blue-500 text-white ">
    //       Create
    //     </button>

    //   </form>
    // </div>


    <div className="w-80 h-screen pl-4 pt-4">
      <form onSubmit={handelSubmit} className="bg-amber-50 border rounded-2 p-6 flex flex-col w-100 gap-2">
       
        <input
          ref={(e)=>inpRef.current.productName=e}
          className="p-2  border rounded border-gray-400 "
          type="text"
          placeholder="username"
        />
        <input   
          ref={(e)=>inpRef.current.password=e}
          className="p-2  border rounded border-gray-400"
          type="password"
          placeholder="userPass"
        />
        <input  
          ref={(e)=>inpRef.current.email=e}
          className="p-2  border rounded border-gray-400 "
          type="email"
          placeholder="Email"
        />
        <button className="border rounded p-2 w-60 bg-blue-500 text-white ">
          Create
        </button>
    
      </form>
     
      </div>

 

    
  );
};

export default Form;
