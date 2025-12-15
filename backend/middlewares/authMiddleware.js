import jwt from "jsonwebtoken"
import User from "../models/userModel.js"

export const secure = async (req, res, next) =>{
    let token;
    const authorization = req.headers["authorization"]


    if (authorization && authorization.startsWith("Bearer"))
    {
        try {
          token = req.headers.authorization.split(" ")[1];
          const decode = jwt.verify(token, process.env.JWT_SECRET);
          req.user = await User.findById(decode.id).select("-password");
          next();  
        } 
        catch (error) {
        res.status(400).json({
            status: false,
            message: error.message || "not authorizes, token failed"
        }) 
        }
    }

    if(!token){
        res.status(401).json({message: "not authorized, no token"});
    } 
}