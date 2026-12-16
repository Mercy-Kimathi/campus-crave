import express from "express";
import { db } from "./prisma/db.js";
import cors from "cors";


require('dotenv').config();
const app = express();//creates our backend application
const PORT = process.env.PORT || 5173;
app.use(cors());
app.use(express.json());//allow backend to receive JSON data from frontend

app.get("/", (req, res) => {
    res.send("CampusCrave API is running!");//app.get gets a route and sends a response to the frontend
});
app.get("/users", async (req, res) => {
    try {
        const users = await db.orm.public.User.all();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Database error" });
    }
});

app.listen(5173, () => { //app.listen - starts the server i.e listens for incoming requests from port 5173 and executes the callback function when the server is running
    console.log("Server running on port 5173");
});