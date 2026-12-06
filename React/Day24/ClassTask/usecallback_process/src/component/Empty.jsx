import FetchProcess from "../hooks/FetchProcess";

const Empty = () => {

    const {cart} = FetchProcess()   





    
  return (
    <>
      
      <div>
        {cart.map((e)=>(

          <div key={e.id} >{e.title}</div>
        ))}
      </div>
    </>
  );
};

export default Empty;