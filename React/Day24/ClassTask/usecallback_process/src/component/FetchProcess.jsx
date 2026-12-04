import { useState } from "react";

const FetchProcess = () => {


    const [showData,setShowData] = useState([])

    const getdats = async ()=>{
        try {
            const res = await fetch("http://dummyjson.com/products")
            const parse = await  res.json()
            console.log(parse);
            setShowData(parse)
            
        } catch (error) {
            console.log('Error');
            
        }
    }

  return (
    <>
      <div>
{showData}

      </div>
    </>
  );
};

export default FetchProcess;