import { useEffect, useState } from "react"

const useFetchData = (url) => {

    const [saveData, setSaveData] = useState([])

    const [theme,setTheme] = useState(true)

    const fetchData = async () => {

        try {
            const res = await fetch(url)
            const changeData = await res.json()

          const key = Object.keys(changeData).find((e)=>Array.isArray(changeData[e]))

          setSaveData(changeData[key])


        } catch (error) {

            console.log(error);


        }

    }

    const handleClick = ()=>{

        setTheme(!theme)
        
        
    }
  
    useEffect(() => {
        fetchData()
    },[])

    return { saveData, theme, handleClick }
}

export default useFetchData