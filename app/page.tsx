import Image from "next/image";

export default function Home() {
  return (
   <div className=" min-h-screen p-6   flex flex-col justify-center items-center bg-gray-300   ">
  <div className="text-center items-center p-10  ">
          <h1 className="text-5xl font-bold ">This is my first Next Project </h1>

  </div>
  <div className="w-full max-w-sm p-8 bg-white rounded-xl shadow-md border-gray-100       ">
 <form action="get" className="flex flex-col   ">
  <label  className=" block text-sm font-medium p-1  "> </label>
  <input type="email" placeholder="Enter your Email " className=" p-2 rounded-lg m-2   "  />
    <label  className=" block text-sm font-medium p-1  "> </label>
  <input type="password" placeholder="Enter your password" className="p-2 rounded-lg m-2 " />
 
  
  <div>
     <button className="bg-blue-500 text-white w-full rounded-xl  font-bold p-2 text-center  flex items-center ">Login</button>
  </div>
  </form> 
  
  </div>

  
       

    </div>
    
    
  );
}