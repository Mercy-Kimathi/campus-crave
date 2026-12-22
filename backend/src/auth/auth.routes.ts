import { Router } from "express";
import {db} from "../prisma/db";
import bcrypt from "bcrypt";
const router = Router();
router.post("/signup", async(req,res)=>{
    try{
        const {name,email,password} = req.body;
        const existingUser= await db.orm.public.User
                            .where({ email })
                            .first()
            if(existingUser){
                return res.status(409).json({
                    message: "message already created"
                })
            }
        const passwordHash = await bcrypt.hash(password, 10)//we have to hash, never the original password
        const newUser= await db.orm.public.User.create({
            name,
            email,
            passwordHash,
            role: "CUSTOMER",
        })
        return res.status(201).json({
            message: "user created successfully",
            user: {
                id: newUser.id,
                name: newUser.name,
                passwordHash: newUser.passwordHash,
                role: newUser.role
            }
        })
                       
    } catch(error){
        console.error("SIGNUP ERROR:", error)
        res.status(500).json({
            message: "something went wrong",
            error: String(error)
        })
    }
});
export default router;