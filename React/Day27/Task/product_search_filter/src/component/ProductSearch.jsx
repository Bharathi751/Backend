import { useEffect, useMemo, useState } from "react";

const ProductSearch = () => {

    const [showData, setShowData] = useState([])
    const [search, setSearch] = useState("")
    const [cat, setCategory] = useState("")

    const fetchproducts = async () => {
        try {
            const res = await fetch("https://dummyjson.com/products")
            const parse = await res.json()
            const data = parse.products
            setShowData(data)
            console.log(showData);


        } catch (error) {

            console.log("Error", error);
        }
    }

    useEffect(() => {
        fetchproducts()
    }, [])
    
    const cateo = showData.map((e) => e.category)

    const removeDuplicate = [...new Set(cateo)]

    const filtereProduct = useMemo(() => {

        let copy = [...showData]
      
        copy = copy.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))
        
        copy = copy.filter((e) => cat === ""|| e.category === cat)
   
     return copy

    }, [showData, search, cat])

     

    return (
        <>
            <div>
                <h1>Proucts</h1>
            </div>

            <div>
                <input type="text" placeholder="search By name.." onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div>
                <select onChange={(e)=>setCategory(e.target.value)}>
            <option value="">All Category</option>
            {removeDuplicate.map((e)=>(
                <option key={e} value={e}>{e}</option>
            ))}
            

        </select>
            </div>

            <div>
                {filtereProduct.length > 0 ?(filtereProduct.map((e) => (
                    <div key={e.id} className="flex flex-col gap-5">
                        <h1>{e.title}</h1>
                        <p>{e.category}</p>
                    </div>
                ))):(
                    <h2>No Products Found</h2>
                )}
                {}
            </div>

        </>
    );
};

export default ProductSearch;