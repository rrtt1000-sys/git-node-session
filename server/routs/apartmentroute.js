const express=require("express")
const router =express.Router()
const verify=require("../medelware/verify")
const apartcontroller=require("../controllers/apartcontroler")
router.get("/",apartcontroller.getallApartments)
router.get("/:idd",apartcontroller.getApArtmentbyid)
router.use(verify)
router.post("/",apartcontroller.createApartment)
router.delete("/:id",apartcontroller.deleteApartment)

module.exports=router