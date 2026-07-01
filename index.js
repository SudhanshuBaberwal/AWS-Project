import express from "express"
import dotenv from "dotenv"

dotenv.config()

const port = process.env.PORT || 3000;
const app = express()

app.get("/" , (req , res) => {
    return res.status(200).json({message : "All Version 2 for CI-CD"})
})

app.get("/health" , (req , res) => {
    return res.status(200).json({message : "hello sudhanshu"})
})

app.listen(port , () => {
    console.log("Server running on port : " , port)
})