import { useState } from "react";

const App = () => {

  const employees = [
    {id:101,name:"Arun",department:"IT",salary:45000},
    {id:102,name:"Manoj",department:"HR",salary:35000},
    {id:103,name:"Prem",department:"Marketing",salary:30000},
    {id:104,name:"Imman",department:"Finance",salary:55000},
    {id:105,name:"Summan",department:"IT",salary:37000},
    {id:106,name:"Miracle",department:"HR",salary:40000},
    {id:107,name:"Tamil",department:"Marketing",salary:50000},
    {id:108,name:"Vicky",department:"IT",salary:20000},
    {id:109,name:"Akash",department:"Finance",salary:25000},
    {id:1010,name:"Bharathi",department:"HR",salary:28000}
  ]

  const [search,setSearch] = useState("")
  const [department,setDepartment] = useState("")
  const [sort,setSort] = useState("")
  const [theme,setTheme] = useState("")

  let copy = [...employees]

  if (search) {

    copy = copy.filter((e)=>e.name.toLowerCase().includes(search.toLowerCase())) 
  }

  if (sort==="high") {
   copy = copy.sort((a,b)=>a.salary-b.salary) 
  }

  if (sort==="low") {
   copy = copy.sort((a,b)=>b.salary-a.salary) 
  }

  const handleDepartment = () => {
    const removeduplio
      
  }
  
  

  return (
    <>
  <div>

   <div>
  <input type="text" placeholder="Search by name" onChange={(e)=>setSearch(e.target.value)} />
   </div>

   <div>
    <select onChange={(e)=>setSort(e.target.value)}> 
      <option>Select One..</option>
      <option>Low to High</option>
      <option>High to Low</option>
    </select>
   </div>

   <div>
    <select onChange={handleDepartment}>
      <option>Select Department</option>
      <option value=""></option>
    </select>
   </div>

  </div>



  <div>
    <div>
    {copy.map((e)=>(
      <div key={e.id}>
        <h2>{e.name}</h2>
        <p>{e.department}</p>
        <p>{e.salary}</p>
      </div>


   ))}
   </div>
  </div>
    </>
  );
};

export default App;