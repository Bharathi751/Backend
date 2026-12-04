import { useState } from "react";

const Searchprocess = () => {

    const [showData,setShowData] = useState([])
           
    const getDatas = async()=>{
        try {

            const res = await fetch("https://dummyjson.com/products?limit=20")
            
            const parse = await res.json()

            setShowData(parse)
            
        } catch (error) {

            console.log();
            
            
        }


    }



    
  return (
    <>
      <div>

      </div>
    </>
  );
};

export default Searchprocess;