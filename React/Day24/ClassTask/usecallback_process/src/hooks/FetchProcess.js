import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const FetchProcess = () => {
     const navigate = useNavigate()

    const [saveData,setSaveData] =useState([])

    // const [showData,setShowData] = useState()

    const [search,setSearch] = useState("")

    const [short,setShort] = useState([])

    const [cat,setCat] = useState("")

    const [cart,setCart] = useState([])

    const name = "tamil"
    

    const arr = [1,2,3,4]

    const getdats = async()=>{
        try {

            const res = await (await fetch("https://dummyjson.com/products")).json()
            const key = Object.keys(res).find((e)=>Array.isArray(res[e]))
            setSaveData(res[key])
          
        } catch (error) {
            console.log(error);
        }
    }

     useEffect(()=>{
        getdats()
    },[])

 let copy = [...saveData]     

    const handleSearch = (e) => {

        setSearch(e.target.value)
        
    }
    if (search) {
    copy = copy.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))

    }
   
    const handleSelect = (e)=>{
        setShort(e.target.value)
    }

    if(short==="high"){
        copy = copy.sort((a,b)=>a.price-b.price)
    }
    if(short==="low"){
        copy = copy.sort((a,b)=>b.price-a.price)
    }

    const cateo = copy.map((e,i)=>e.category)

    // console.log(cateo)

    const removeDuplicate = [...new Set(cateo)]

    // console.log(removeDuplicate);
    
    
    const handlCat = (e)=>{

        setCat(e.target.value)
    }

    if(cat){
        copy =copy.filter((e,i)=>e.category===cat)

    }

    const handleprice= ()=>{

        navigate("/card")



    }
    const addCart = (product) => {
        
        
        setCart((p)=>[...p,product])
    }

    
    console.log("This is cart",cart);
    
    
    

   

  return {saveData, handleSearch, handleSelect, handlCat, handleprice, addCart, cart, copy ,name, arr }

}

export default FetchProcess 