
const Apartment=require("../models/apartment")

const getallApartments=async (req,res)=>{
    const someapartment=await Apartment.find().lean()
    if(!someapartment?.length){
        return res.status(400).json({messege:'no apartments found'})
    }
    res.json(someapartment)
}
const getApArtmentbyid=async (req,res)=>{
    const {idd}=req.params
    console.log(req.params.idd);
    console.log("fyhkjfcyh");
    
    const onapartment=await Apartment.findById(idd).populate('owner').lean()
    if(!onapartment){
        return res.status(400).json({messege:'no Apartment found'})
    }
    console.log("הצליח");
    
    res.json(onapartment)
}

const deleteApartment=async(req,res)=>{
    const {id}=req.params
    const onApartment=await Apartment.findById(id).exec()
    if(!Apartment)
        return res.status(400).json({messege:'no Apartment found'})
    const result = await Apartment.deleteOne()
    
    res.json("this Apartment delete")  
}
const createApartment=async(req,res)=>{
    
   const {cost,region,address,beds,desc,details,imgurl,owner,rating}=req.body
   if(!cost&!beds&!imgurl&!address)
    return res.status(400).json({messege:'cost and bads  are required'})
    const onApartment=await Apartment.create({cost,region,address,beds,desc,details,imgurl,owner,rating})
    console.log(onApartment.owner);
    if(onApartment){
        return res.status(201).json({messege:'new Apartment created'})
    
    
    }
    
  else
  return res.status(400).json({messege:'invalid Apartment'})

}

module.exports={getallApartments,getApArtmentbyid,deleteApartment,createApartment}
