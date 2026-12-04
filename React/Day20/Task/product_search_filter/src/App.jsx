import { useEffect, useState } from "react";
import Skaleton from "./components/Skaleton";

const App = () => {

  const [showData,setShowData] = useState([])

  const [loading,setLoading] = useState(true)

  const fetchProcess = async()=>{

    try {

      const res = await fetch("https://dummyjson.com/products?limit=6")

      const parseData = await res.json()

      // const data = parseData.products

      setShowData(parseData.products)

      // console.log(showData);

      setTimeout(()=>{
        setLoading(false)
      },5000)

      setLoading(false)
      

      
    } catch (error) {

      console.log('Error',error);
      
      
    }
  }


  useEffect(()=>{
fetchProcess()
  },[])
  


  return (
    <>
     
     <div className="flex gap-20 p-10 justify-center flex-wrap">
         {loading ?<Skaleton/>: showData.map((e,i)=>(
        <div key={i} className="w-72  rounded-lg  border border-gray-200 bg-white p-4 shadow-sm ">
         {/* Product Image Placeholder */}
         <div className="mb-4 h-44 w-full rounded-md">
          <img src={e.images} alt={e.images} />
         </div>

         {/* Category / Badge Placeholder */}
         <div className="mb-2 h-3 w-1/4 rounded ">
         {e.category}
         </div>    

         {/* Product Title Placeholder */}
         <div className="mb-2 h-20 w-3/4 rounded">
         {e.title}
         </div>
{/* 
         Description Lines Placeholder
         <div className="mb-4 space-y-2">
           <div className="h-3 w-full rounded bg-gray-300 dark:bg-gray-700"></div>
           <div className="h-3 w-5/6 rounded bg-gray-300 dark:bg-gray-700"></div>
         </div> */}

          {/* Price & Button Placeholder */}
          <div className="flex items-center justify-between pt-2">
             <div className="h-6 w-16 rounded ">{e.price}</div>
             <div className="h-9 w-24 rounded-md"> <button>Add to Cart</button></div>
           </div>
     </div>

      ))}

    </div>


    </>
  );
};

export default App;
