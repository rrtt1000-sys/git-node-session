const mongoose=require("mongoose")
const conectdb=async()=>{
try{
    await mongoose.connect (process.env.DATABASE_URI)
}
catch(ex){
    console.log("connection to db fail "+ex.massage );
    }
}
module.exports=conectdb