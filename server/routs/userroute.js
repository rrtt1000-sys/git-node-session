const express=require("express")
const router =express.Router()
const usercontroller=require("../controllers/usercontroler")

router.put("/:id",usercontroller.updateuser)
router.delete("/:id",usercontroller.deletefav)
router.get("/:id",usercontroller.getfab)
module.exports=router