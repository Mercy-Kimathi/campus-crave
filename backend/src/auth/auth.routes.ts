import { Router } from "express";
import {db} from "../prisma/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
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
router.post("/login", async(req,res)=>{
    try{
        const {email, password}=req.body
        const user= await db.orm.public.User
                    .where({email})
                    .first()
            if(!user){
                return res.status(401).json({
                    message: "Invalid email or password"
                })
            }
        const isPasswordValid= await bcrypt.compare(
            password,
            user.passwordHash
        )
        if(!isPasswordValid){
            return res.status(401).json({
                message: "invalid password"
            })
        }
        const token=jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_TOKEN!,
            { expiresIn: "20min" as const }
        )
        return res.status(200).json({
            message: "the status successful",
            token,
            user:
            {
                id: user.id,
                name: user.name,
                email: user.role,
                role: user.role

            }
        })
    }catch(error){
        console.log("/LOGIN ERROR", error)
        res.status(500).json({
            message: "something went wrong with login",
            error: String(error)
        })
    }
})
export default router;