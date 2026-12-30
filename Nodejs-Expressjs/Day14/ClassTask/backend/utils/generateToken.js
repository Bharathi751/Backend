import jwt from 'jsonwebtoken'

export const cookieOptions =()=>({
    httpOnly:true,
    secure:process.env.NODE_ENV === "prodution",
    sameSite:"lax",
    path:"/"
})

const generateToken = (res ,userid)=>{

    console.log(res,userid);


    const token = jwt.sign({id:userid,})

}