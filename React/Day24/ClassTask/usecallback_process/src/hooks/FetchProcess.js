import { useEffect, useState } from "react";

const FetchProcess = (url) => {

    const [saveData,setSaveData] =useState([])

    // const [showData,setShowData] = useState()

    const [search,setSearch] = useState("")

    const [short,setShort] = useState([])

    const [cat,setCat] = useState("")

    const getdats = async()=>{
        try {

            const res = await (await fetch(url)).json()
            const key = Object.keys(res).find((e)=>Array.isArray(res[e]))
             console.log(key)
            setSaveData(res[key])
            console.log(saveData)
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

    copy =copy.filter

    }
   
    const handleSelect = (e)=>{
        setShort(e.target.value)
    }

    if(short==="high"){
        copy = copy.sort((a,b)=>a.price-b.price)
    }
    if(short==="low"){
        copy = copy.save
    }

    
    const handlCat = ()=>{

    }

    const handleprice= ()=>{


    }
    

   

  return {saveData, handleSearch, handleSelect, handlCat, handleprice, copy}

}

export default FetchProcess 