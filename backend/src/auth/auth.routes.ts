import { Router } from "express";
const router = Router();
router.post("/signup", async(req,res)=>{
    try{
        const {name,email,password} = req.body;
    } catch(error){
        res.status(500).json({
            message: "something went wrong"
        })
    }
});
export default router;