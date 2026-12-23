import { Request, Response,NextFunction } from "express";
import { resolve } from "node:path";
export const authorizeRoles= (...allowedRole:string[])=>{
    return(req: Request, res: Response,next: NextFunction)=>{
        const user= res.locals.user;
        
        if(!user || !allowedRole.includes(user.role)){
            return res.status(403).json({
                message: "Forbidden access. you dont have permission"
            });
            
        }
    }
}