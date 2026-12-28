import { useState } from "react";
import axios from 'axios'

const Login = () => {

    const [userDatas,setUserDatas] = useState({useremail:"",userpassword:""})

    const handleChange = (e)=>{

        const adding = {...userDatas,[e.target.name]:e.target.value}

        setUserDatas(adding)
    }

    const handleSubmit = async(e)=>{

        e.preventDefault()

        try {
            const res = await axios.post("http://localhost:5000/api/auth/login",userDatas)

            alert(res.data.msg)
            console.log(res.data.checkEmail);
            

            setUserDatas({useremail:"",userpassword:""})
            
        } catch (error) {
            alert(error.response.data.msg)
        }

    }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" name="useremail" value={userDatas.useremail} placeholder="Enter the Email " onChange={handleChange} />
        <input type="password" name="userpassword" value={userDatas.userpassword} placeholder="Enter the Password " onChange={handleChange} />
        <input type="submit" value={"Login"} />
      </form>
    </>
  );
};

export default Login;