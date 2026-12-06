import FetchProcess from "../hooks/FetchProcess";

const Products = () => {


    const { copy, handleSearch, handleSelect, handlCat, handleprice, addCart, cart } = FetchProcess("https://dummyjson.com/products")

  return (
    <>
    <div className="flex p-3 bg-blue-100">

        <div className="p-1 font-semibold text-2xl">
            <input className="border w-100 rounded-full p-2 " type="text" placeholder="Search by name..." onChange={handleSearch} />
        </div>

        <div className="p-1 font-semibold text-2xl">
            <select onChange={handleSelect} >
                <option value="">Select One...</option>
                <option value="high">Low to High</option>
                <option value="low">High to Low</option>
            </select>
        </div>

        <div className="text-2xl p-1">
            <button className="border p-2 w-30 bg-blue-600 text-white rounded-full" onClick={()=>handleprice(10)}>Go to Cart</button>
        </div>

        <div>
            <select onChange={handlCat}>
                <option value="">Select Category v</option>
                <option value=""></option>
            </select>
        </div>
    </div>


    <div className="  p-4 flex flex-wrap justify-around gap-10">
        {copy.map((e)=>(
            <div className="bg-gray-200 p-4 flex flex-col items-center gap-2 rounded " key={e.id}>
                <img className=" w-25 h-25 object-contain border rounded-2xl p-1" src={e.thumbnail} alt=""  />
                <h1 className="bg-red-200 p-1 rounded ">{e.title}</h1>
                <p>{e.price}</p>
                <button className="bg-red-700 p-1 rounded ">Buy Now</button>
                <button onClick={()=>addCart(e)}  className="bg-green-400 p-1 rounded " >Add Cart</button>
            </div>


        ))}
    </div>
      
    </>
  );
};

export default Products;