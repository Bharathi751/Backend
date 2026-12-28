import { useState } from "react";
import axios from 'axios'

const Register = () => {

    const [userDatas,setUserDatas] = useState({username:"",useremail:"",userpassword:""})

    const handleChange = (e)=>{

        const adding = {...userDatas,[e.target.name]:e.target.value}

        setUserDatas(adding)
    }

    const handleSubmit = async(e)=>{

        e.preventDefault()

        try {
            const res = await axios.post("http://localhost:5000/api/auth/register",userDatas)

            alert(res.data.msg)

            setUserDatas({username:"",useremail:"",userpassword:""})
            
        } catch (error) {
            alert(error.response.data.msg)
        }

    }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" value={userDatas.username} placeholder="Enter the Name " onChange={handleChange} />
        <input type="email" name="useremail" value={userDatas.useremail} placeholder="Enter the Email " onChange={handleChange} />
        <input type="password" name="userpassword" value={userDatas.userpassword} placeholder="Enter the Password " onChange={handleChange} />
        <input type="submit" value={"Register"} />
      </form>
    </>
  );
};

export default Register;