
// import useCart from "../hooks/useCarts";

import FetchProcess from "../hooks/FetchProcess";

// const Empty = () => {

//     const {data} = useCart()  


// console.log(data);



    
//   return (
//     <>
      
//       <div>
//         {data.map((e)=>(

//           <div key={e.id} >{e.title}</div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default Empty; 

const Empty = () => {

  const {cart,name, arr} = FetchProcess() 
  console.log(FetchProcess());
  
  console.log(name);
  console.log(arr);
  console.log(cart);
  
  
  return (
    <>
      
    </>
  );
};

export default Empty;