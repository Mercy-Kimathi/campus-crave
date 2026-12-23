import { Request, Response,NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticateToken=(
    req: Request,
    res: Response,
    next: NextFunction
)=>{
    const authHeaders=req.headers.authorization;
    const token= authHeaders?.split(" ")[1];
if(!token){
    return res.status(401).json({
        message: "Access denied. No token found"
    });
}
    jwt.verify(token, process.env.JWT_TOKEN!,(err,decoded)=>{
    if(err){
        console.log("JWT ERROR", err);
        return res.status(403).json({
            message: "Invalid or expired token"
        });
    }
    res.locals.user= decoded;
    next();
})
}
