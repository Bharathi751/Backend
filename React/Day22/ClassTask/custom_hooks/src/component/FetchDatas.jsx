
import useFetchData from "../hooks/useFetchData";

const FetchDatas = () => {

    

    const { saveData, theme, handleClick} = useFetchData("https://dummyjson.com/products")
    

  return (
    <>
    <div className={theme?"bg-black  ":"bg-white"}>
      <div className="p-3">
      <button  onClick={handleClick} className={theme?"bg-white text-black p-2 w-20 rounded-full ":"bg-black text-white p-2  w-20 rounded-full "}>
        {theme?"Light":"Dark"}
      </button>
    </div>
          <div className="  p-4 flex flex-wrap justify-around gap-10">
              {saveData.map((e) => (
                  <div key={e.id} className={theme? "bg-black text-white flex flex-col gap-3 border-2 border-white p-4 rounded-2xl":"bg-white border-2 text-black flex flex-col gap-3 p-4 rounded-2xl"} >
                    <img   className=" rounded bg-red-200 p-1 w-28 h-28 object-contain"  src={e.thumbnail} alt={e.title}  />
                      <h2 className="bg-red-500 p-1 rounded ">{e.title}</h2>
                      <p className="">{ e.price}</p>
                      <p>{e.category}</p>
                  </div>
              ))}
      </div>
    </div>
    </>
  );
};

export default FetchDatas;
