require('dotenv').config()

const express=require("express")

const app=express()

const mongoose=require("mongoose")
const cors =require("cors")
const connectdb=require("./config/dbconne")
const corsOptions=require("./config/corsoption")



app.use(express.json())
app.use(express.static("public"))
app.use(cors(corsOptions))
connectdb()
app.use("/api/user",require("./routs/userroute"))
app.use("/api/apartment",require("./routs/apartmentroute"))
app.use("/api/auth",require("./routs/authrouts"))

const PORT=process.env.PORT||1122

app.get("/",(req,res)=>{
    res.send("this is the home page")
})


mongoose.connection.once('open',()=>{
    console.log("connect to db sucsses")
    app.listen(PORT,()=>{
        console.log(`server running on port ${PORT}`)
    })
   
})
mongoose.connection.on('error',(err)=>{
    console.log("**********db err*************")
    console.log(err)
})